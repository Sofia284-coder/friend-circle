import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Circle: friendship manager",
    template: "%s | Circle",
  },
  description:
    "Keep track of the people who matter: when you last talked, birthdays, and who to reach out to next.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="wrap main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
