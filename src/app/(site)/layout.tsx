import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SeasonalSnow from "@/components/SeasonalSnow";
import { getNav } from "@/lib/nav";
import { isChristmasSeason } from "@/lib/season";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const nav = await getNav();

  return (
    <>
      {isChristmasSeason() && <SeasonalSnow />}
      <SplashScreen />
      <Header nav={nav} />
      <main className="min-h-screen bg-ivory">{children}</main>
      <Footer nav={nav} />
      <ScrollToTopButton />
    </>
  );
}
