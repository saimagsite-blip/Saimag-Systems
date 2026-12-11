/**
 * Google Apps Script for Saimag Systems Lead, Ad Click & WhatsApp Click Tracking
 * 
 * Instructions:
 * 1. Open Google Sheets (with your Google account).
 * 2. Ensure there is a sheet tab named: "conversions"
 *    Row 1 headers: Timestamp | Name | Email | Phone | Message | Product | GCLID (zc_gad)
 *    ("ad_clicks" and "whatsapp_clicks" tabs are created automatically!)
 * 3. In Google Sheets menu, click: Extensions > Apps Script
 * 4. Replace the editor code with this script and Save.
 * 5. Click "Deploy" > "Manage deployments" > Edit (pencil icon) > New version > "Deploy".
 *    (Or "Deploy" > "New deployment" > Type: "Web app", Execute as: "Me", Who has access: "Anyone").
 * 6. Add the Web app URL as GOOGLE_SHEETS_WEBHOOK_URL in Vercel Environment Variables and .env.local.
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var data = {};
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    var timestamp = data.timestamp ? new Date(data.timestamp) : new Date();

    if (data.sheetName === "ad_clicks" || data.eventType === "ad_click") {
      var clicksSheet = ss.getSheetByName("ad_clicks");
      if (!clicksSheet) {
        clicksSheet = ss.insertSheet("ad_clicks");
        clicksSheet.appendRow([
          "Timestamp",
          "GCLID",
          "Landing URL",
          "Referrer",
          "UTM Source",
          "UTM Medium",
          "UTM Campaign",
          "UTM Term"
        ]);
      }

      clicksSheet.appendRow([
        timestamp,
        data.gclid || data.zc_gad || "",
        data.landingUrl || "",
        data.referrer || "",
        data.utmSource || "",
        data.utmMedium || "",
        data.utmCampaign || "",
        data.utmTerm || ""
      ]);

      return ContentService.createTextOutput(
        JSON.stringify({ status: "success", message: "Ad click recorded" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    if (data.sheetName === "whatsapp_clicks" || data.eventType === "whatsapp_click") {
      var waSheet = ss.getSheetByName("whatsapp_clicks");
      if (!waSheet) {
        waSheet = ss.insertSheet("whatsapp_clicks");
        waSheet.appendRow([
          "Timestamp",
          "Button Source",
          "Page URL",
          "GCLID (zc_gad)",
          "Referrer",
          "UTM Source",
          "UTM Medium",
          "UTM Campaign"
        ]);
      }

      waSheet.appendRow([
        timestamp,
        data.source || "WhatsApp Button",
        data.pageUrl || "",
        data.zc_gad || "",
        data.referrer || "",
        data.utmSource || "",
        data.utmMedium || "",
        data.utmCampaign || ""
      ]);

      return ContentService.createTextOutput(
        JSON.stringify({ status: "success", message: "WhatsApp click recorded" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = ss.getSheetByName("conversions") || ss.getActiveSheet();
    var name = data.name || "";
    var email = data.email || "";
    var phone = data.phone || "";
    var message = data.message || "";
    var product = data.productTitle || "";
    var zcGad = data.zc_gad || "";

    sheet.appendRow([
      timestamp,
      name,
      email,
      phone,
      message,
      product,
      zcGad
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success", message: "Lead recorded" })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", error: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
