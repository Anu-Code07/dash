import { headers } from "next/headers";

/** Absolute origin of the current request, for share links and QR codes. */
export async function origin(): Promise<string> {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

/** WhatsApp click-to-chat link. With an Indian mobile number it opens that chat; without, it opens the share picker. */
export function whatsappLink(text: string, phone?: string) {
  return `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;
}
