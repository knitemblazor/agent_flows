import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Upskill — Learn the new tech job market",
  description:
    "An upskilling platform with structured tracks across software, data, AI, cloud, security, and career skills — plus an AI tutor powered by Claude.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-500">
            Built with Next.js · AI Tutor powered by Claude · Your progress is saved
            locally in your browser.
          </div>
        </footer>
      </body>
    </html>
  );
}
