import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact | Blendi Maliqi",
  description:
    "Get in touch with Blendi Maliqi, Fullstack Software Developer based in Oslo, Norway. Email, LinkedIn, and availability details.",
  alternates: {
    canonical: "https://blendimaliqi.com/contact",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
