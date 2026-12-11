import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      gclid,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      landingUrl,
      referrer,
    } = body;

    if (!gclid && !utmSource && !utmMedium) {
      return NextResponse.json({ success: false, status: "ignored" });
    }

    const googleSheetWebhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (!googleSheetWebhook) {
      return NextResponse.json({ success: true, googleSheet: "skipped" });
    }

    const sheetResponse = await fetch(googleSheetWebhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventType: "ad_click",
        eventId: crypto.randomUUID(),
        sheetName: "ad_clicks",
        timestamp: new Date().toISOString(),
        gclid: gclid || "",
        zc_gad: gclid || "",
        landingUrl: landingUrl || "",
        referrer: referrer || "",
        utmSource: utmSource || "",
        utmMedium: utmMedium || "",
        utmCampaign: utmCampaign || "",
        utmTerm: utmTerm || "",
        secret: process.env.WEBHOOK_SECRET || "",
      }),
    });

    return NextResponse.json({
      success: true,
      googleSheet: sheetResponse.ok ? "success" : "failed",
    });
  } catch (error) {
    console.error("Error recording ad click:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
