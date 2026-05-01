import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trenton's Self Storage",
  description: "Built with NoCMS",
};

// Inspector script is gated server-side by env (set only by the editor when
// spawning preview dev servers). The script self-no-ops without ?nocms-edit=1.
const editorOrigin = process.env.NOCMS_EDITOR_ORIGIN;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;600;700&family=Red+Hat+Text:wght@400;500;600;700&family=Red+Hat+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {editorOrigin && (
          <script async src={`${editorOrigin}/nocms-inspector.js`} />
        )}
      </head>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
