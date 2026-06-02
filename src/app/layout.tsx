import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShippingLabelModal from "@/components/ui/ShippingLabelModal";
import OptInModal from "@/components/ui/OptInModal";
import VideoPlayerModal from "@/components/ui/VideoPlayerModal";

export const metadata: Metadata = {
  title: "Synergy 3D — Digital Dental Lab",
  description:
    "New York's premier digital dental lab for CAD/CAM crowns, restorations, scanner integrations, and clinical education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppProvider>
          <div className="site-shell" style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Header />
            <main style={{ flex: 1, paddingTop: "96px" }}>{children}</main>
            <Footer />
          </div>
          <ShippingLabelModal />
          <OptInModal />
          <VideoPlayerModal />
        </AppProvider>
      </body>
    </html>
  );
}
