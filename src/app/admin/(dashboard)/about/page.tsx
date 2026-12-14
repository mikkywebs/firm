import { getAboutContent } from "@/lib/about-content";
import AboutForm from "./AboutForm";

export default async function AdminAboutPage() {
  const { intro, mission, vision, objectives } = await getAboutContent();

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Homepage & About</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/60">
        Edit the Introduction, Mission, Vision and Objectives shown on the
        public About page. Saving here replaces what&rsquo;s shown there
        immediately.
      </p>
      <AboutForm intro={intro} mission={mission} vision={vision} objectives={objectives} />
    </div>
  );
}
