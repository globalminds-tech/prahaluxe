import { Header } from "@/components/store/header";
import { Footer } from "@/components/store/footer";
import { AboutInteractive } from "@/components/store/about-interactive";

export const metadata = {
  title: "About Us · Praha Luxe — Woven with Tradition, Styled for Today",
  description:
    "PRAHA LUXE was born from a shared dream between founders Smitha Rajesh and Sridevi Sriram — a Dubai fashion boutique celebrating confidence, individuality, and elegance.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1C1712] selection:bg-[#C6A778]/25 selection:text-[#1C1712] antialiased">
      <Header />
      <AboutInteractive />
      <Footer />
    </div>
  );
}
