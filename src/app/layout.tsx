import type { Metadata } from "next";
import "./globals.css";
import NavBar from "./components/NavBar";

export const metadata: Metadata = {
  title: "DevFinder",
  description: "A website to find developers github profile and repositories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="flex flex-col min-h-screen max-h-fit"
      >
        
        <NavBar />
        <div className="flex justify-center flex-grow-1 bg-[#EFF0F4]">
          <div className="h-full w-full max-w-7xl px-3 md:px-6 py-4 md:py-8">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
