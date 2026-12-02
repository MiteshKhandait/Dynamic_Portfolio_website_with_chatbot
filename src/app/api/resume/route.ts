import { NextRequest, NextResponse, connection } from 'next/server';

const FALLBACK_FILENAME = 'Mitesh_Khandait_Resume.pdf';
const FETCH_TIMEOUT_MS = 8000;

/**
 * Resolves a Google Drive sharing link, bare Drive file ID, or direct PDF URL
 * into a direct-download endpoint without caching stale versions.
 */
function resolveDownloadUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Google Drive /file/d/<FILE_ID>/... link
  const filePathMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (filePathMatch) {
    return `https://drive.google.com/uc?export=download&id=${filePathMatch[1]}`;
  }

  // Google Drive ?id=<FILE_ID> link
  const idQueryMatch = trimmed.match(/drive\.google\.com\/.*[?&]id=([a-zA-Z0-9_-]+)/);
  if (idQueryMatch) {
    return `https://drive.google.com/uc?export=download&id=${idQueryMatch[1]}`;
  }

  // Bare Google Drive file ID
  if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) {
    return `https://drive.google.com/uc?export=download&id=${trimmed}`;
  }

  // Standard direct HTTPS URL
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return null;
}

export async function GET(req: NextRequest) {
  await connection();
  const rawResumeUrl = process.env.RESUME_URL || process.env.NEXT_PUBLIC_RESUME_URL || '';
  const downloadUrl = resolveDownloadUrl(rawResumeUrl);

  if (downloadUrl) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const upstream = await fetch(downloadUrl, {
        redirect: 'follow',
        cache: 'no-store',
        signal: controller.signal,
      });

      if (upstream.ok) {
        const arrayBuf = await upstream.arrayBuffer();
        const bytes = new Uint8Array(arrayBuf);

        // Verify valid PDF signature (%PDF-) so an HTML permission/scan page never downloads as a PDF
        const isValidPdf =
          bytes.length >= 5 &&
          bytes[0] === 0x25 && // %
          bytes[1] === 0x50 && // P
          bytes[2] === 0x44 && // D
          bytes[3] === 0x46 && // F
          bytes[4] === 0x2d;   // -

        if (isValidPdf) {
          return new NextResponse(arrayBuf, {
            status: 200,
            headers: {
              'Content-Type': 'application/pdf',
              'Content-Disposition': `attachment; filename="${FALLBACK_FILENAME}"`,
              'Content-Length': String(bytes.byteLength),
              'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
              Pragma: 'no-cache',
              Expires: '0',
            },
          });
        }
      }
      console.warn('[Resume API] Upstream did not return a valid PDF, falling back to local copy.');
    } catch (err) {
      console.warn('[Resume API] Upstream fetch failed, falling back to local copy:', err);
    } finally {
      clearTimeout(timer);
    }
  }

  // Fallback to bundled static PDF on the edge CDN
  return NextResponse.redirect(new URL(`/${FALLBACK_FILENAME}`, req.url), {
    status: 307,
    headers: {
      'Cache-Control': 'no-store, must-revalidate',
    },
  });
}
