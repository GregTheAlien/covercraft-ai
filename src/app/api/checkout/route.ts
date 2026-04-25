import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-04-22.dahlia",
  });
  try {
    const { letter } = await req.json();

    if (!letter) {
      return NextResponse.json({ error: "No letter provided" }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "CoverCraft AI — Cover Letter",
              description: "Your personalized AI-generated cover letter (instant download)",
              images: [],
            },
            unit_amount: 800, // $8.00
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      // Pass the letter via metadata so the success page can retrieve it
      metadata: { letter: letter.slice(0, 500) }, // Stripe metadata limit
      // We store the full letter in the success URL via a safe encoding
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}`,
    });

    // Store the full letter temporarily via a signed server session
    // For simplicity, pass it as a URL-safe base64 param
    const encoded = Buffer.from(letter).toString("base64url");
    const successUrl = `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}&l=${encoded}`;

    // Re-create with the actual success URL
    await stripe.checkout.sessions.expire(session.id).catch(() => {});

    const finalSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "CoverCraft AI — Cover Letter",
              description: "Your personalized AI-generated cover letter (instant download)",
            },
            unit_amount: 800,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: successUrl,
      cancel_url: `${baseUrl}`,
    });

    return NextResponse.json({ url: finalSession.url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
