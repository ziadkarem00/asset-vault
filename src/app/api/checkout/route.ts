import { NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function POST(req: Request) {
  try {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecretKey) {
      return NextResponse.json(
        { error: 'STRIPE_SECRET_KEY is missing in server environment configuration.' },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: 'Invalid request payload' },
        { status: 400 }
      );
    }

    const { items, customerDetails, successUrl, cancelUrl } = body;

    // Server-side validation of customer details
    if (!customerDetails || !customerDetails.name || !customerDetails.email) {
      return NextResponse.json(
        { error: 'Customer full name and email address are strictly required for checkout.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerDetails.email)) {
      return NextResponse.json(
        { error: 'Invalid customer email address format.' },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'No items provided in cart for checkout session.' },
        { status: 400 }
      );
    }

    const stripe = new Stripe(stripeSecretKey);

    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.title || item.name || 'Digital Asset',
          description: item.description || 'ASSET // VAULT Digital License',
          images: item.image ? [item.image] : [],
        },
        unit_amount: Math.max(50, Math.round((item.price || 1) * 100)),
      },
      quantity: item.quantity || 1,
    }));

    const origin = req.headers.get('origin') || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      customer_email: customerDetails.email.trim(),
      metadata: {
        customerName: customerDetails.name.trim(),
        country: customerDetails.country || 'US',
        notes: (customerDetails.notes || '').slice(0, 500),
      },
      success_url: successUrl || `${origin}/?checkout=success`,
      cancel_url: cancelUrl || `${origin}/?checkout=cancelled`,
    });

    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch (err: any) {
    console.error('Stripe Checkout Security API Error:', err.message || err);
    return NextResponse.json(
      { error: err.message || 'An unexpected error occurred during payment processing.' },
      { status: 500 }
    );
  }
}
