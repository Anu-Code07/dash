import QRCode from "qrcode";

/** Server-rendered QR code as inline SVG (markup comes from the qrcode library, not user input). */
export async function QR({ url, label }: { url: string; label: string }) {
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, color: { dark: "#0e0f0c", light: "#ffffff" } });
  return <div className="qr" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />;
}
