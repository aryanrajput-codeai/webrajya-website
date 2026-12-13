import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact WebRajya — Global Support & Sales",
  description:
    "Get in touch with the WebRajya team. Live online onboarding, phone support, and technical help for businesses across India and worldwide.",
  alternates: {
    canonical: "https://webrajya.com/contact",
  },
  openGraph: {
    title: "Contact WebRajya — Support & Sales",
    description: "Reach our team by phone, WhatsApp, or schedule a live online demo.",
    url: "https://webrajya.com/contact",
    siteName: "WebRajya",
    locale: "en_IN",
    type: "website"
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

