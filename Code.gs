/**
 * LandedMargin — Multi-SKU Landed Cost & Cross-Border Duty Splitter
 * Google Apps Script Web App
 *
 * Serves the 100% browser-local Zero-Trust allocation engine via HtmlService.
 * All CSV parsing, duty calculations, and PDF generation run client-side.
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('LandedMargin — Multi-SKU Landed Cost & Cross-Border Duty Splitter')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
