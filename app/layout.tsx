import type { Metadata, Viewport } from "next";
import { Bowlby_One, Silkscreen, Space_Grotesk } from "next/font/google";
import { Nav } from "@/components/Nav";
import { employerBoard, myApplications } from "@/lib/db";
import { getSid } from "@/lib/session";
import "./globals.css";

const display = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const pixel = Silkscreen({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-pixel", display: "swap" });
const body = Space_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Dash: shifts near you, today",
  description: "Dash connects restaurants, salons, cafés, supermarts, stores and homes with people ready to work.",
};
export const viewport: Viewport = { themeColor: "#0e0f0c" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const sid = await getSid();
  const [mine, board] = sid ? await Promise.all([myApplications(sid), employerBoard(sid)]) : [[], []];
  const newApplicants = board.flatMap((b) => b.applicants).filter((a) => a.app.status === "applied").length;

  return (
    <html lang="en" className={`${display.variable} ${pixel.variable} ${body.variable}`}>
      <body>
        <div className="app">
          <Nav myApps={mine.length} newApplicants={newApplicants} />
          {children}
        </div>
      </body>
    </html>
  );
}
