import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";
import CanvasBackground from "@/components/CanvasBackground";
import PageTransition from "@/components/PageTransition";

export const metadata = {
  title: "URBAN TROP | Architecture & Design",
  description: "Premium architectural portfolio showcasing modern, luxury, and minimalist design.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=nohemi@400,300,500,200,100&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <CanvasBackground />
        <PageTransition />
        <SmoothScrolling>
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}
