import PostHog from "./PostHog";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "FBS 2026 — USA Edition · Partner Report (June)",
  description:
    "Partner intelligence from 91 qualified submissions — intent, budget readiness and jurisdiction demand. Freedom Business Summit 2026, USA Edition.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <PostHog />
        {children}
      </body>
    </html>
  );
}
