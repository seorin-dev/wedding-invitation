import PetalBackground from "@/components/PetalBackground";
import ScrollProgress from "@/components/ScrollProgress";
import EnvelopeIntro from "@/components/EnvelopeIntro";
import BgmButton from "@/components/BgmButton";
import SectionDivider from "@/components/ui/SectionDivider";
import CoverSectionEn from "@/components/CoverSectionEn";
import WeddingGuideSection from "@/components/WeddingGuideSection";
import RsvpSectionEn from "@/components/RsvpSectionEn";
import ScheduleSectionEn from "@/components/ScheduleSectionEn";
import LocationSectionEn from "@/components/LocationSectionEn";
import TransportSectionEn from "@/components/TransportSectionEn";
import ContactSectionEn from "@/components/ContactSectionEn";
import ShareSectionEn from "@/components/ShareSectionEn";

export const metadata = {
  title: "You're Invited — Baedong-Yeon & Ju Sumin's Wedding",
  description: "Join us to celebrate our wedding on May 1, 2027.",
};

export default function EnPage() {
  return (
    <main className="min-h-screen bg-paper-deep">
      <PetalBackground />
      <div className="relative z-10">
        <div className="hidden sm:block fixed inset-0 -z-10 pc-bg" aria-hidden="true" />
        <ScrollProgress />
        <EnvelopeIntro sessionKey="envelope-opened-en" lang="en" />
        <BgmButton />
        <div className="max-w-[480px] mx-auto sm:shadow-2xl sm:shadow-black/10">
          <CoverSectionEn />
          <SectionDivider />
          <WeddingGuideSection />
          <SectionDivider />
          <ScheduleSectionEn />
          <SectionDivider />
          <RsvpSectionEn />
          <SectionDivider />
          <LocationSectionEn />
          <SectionDivider />
          <TransportSectionEn />
          <SectionDivider />
          <ContactSectionEn />
          <SectionDivider />
          <ShareSectionEn />
        </div>
      </div>
    </main>
  );
}
