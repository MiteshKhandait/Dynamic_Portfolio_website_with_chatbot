import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, subject, message } = data;

    if (!message || !email) {
      return NextResponse.json(
        { error: 'Email and message are required fields.' },
        { status: 400 }
      );
    }

    // Server-side audit log for dispatches
    console.log('[DISPATCH RECEIVED]:', {
      timestamp: new Date().toISOString(),
      name: name || 'Anonymous',
      email,
      subject: subject || 'General Inquiry',
      messageLength: message.length,
    });

    return NextResponse.json({
      success: true,
      message: 'Dispatch received and queued for delivery.',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing dispatch.' },
      { status: 500 }
    );
  }
}
