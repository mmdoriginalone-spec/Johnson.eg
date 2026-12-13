import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import WorksGallery from "@/components/WorksGallery";

export const metadata: Metadata = { title: "أعمالنا" };

export default function Works() {
  return (
    <>
      <PageHero title="أعمالنا" sub="شوف بنفسك شغلنا على عربيات عملائنا." />
      <WorksGallery variant="grid" />
      <CtaBand />
    </>
  );
}
