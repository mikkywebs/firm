import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { getNav } from "@/lib/nav";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const nav = await getNav();

  return (
    <>
      <SplashScreen />
      <Header nav={nav} />
      <main className="min-h-screen bg-ivory">{children}</main>
      <Footer nav={nav} />
      <ScrollToTopButton />
    </>
  );
}
