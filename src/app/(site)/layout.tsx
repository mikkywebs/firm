import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SplashScreen />
      <Header />
      <main className="min-h-screen bg-ivory">{children}</main>
      <Footer />
    </>
  );
}
