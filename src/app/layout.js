import { Anton, Newsreader } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });

export const metadata = {
  title: "Aphelion",
  description: "Science stories from the edge",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${newsreader.variable}`}>
      <body className="bg-night text-paper font-body">
          <Header/>
          {children}
          <Footer />
      </body>
    </html>
  );
}