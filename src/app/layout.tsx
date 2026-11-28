import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FitLogProvider } from "@/components/FitLogProvider";
import { Suspense } from "react";

export const metadata = {
  title: "FitLog",
  description: "Workout Library",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <FitLogProvider>
          <Suspense
            fallback={
              <nav className="navbar">
                <div className="logo">FITLOG</div>
              </nav>
            }
          >
            <Navbar />
          </Suspense>

          <main>{children}</main>

          <Footer />
        </FitLogProvider>
      </body>
    </html>
  );
}