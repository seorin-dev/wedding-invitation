import PetalBackground from "@/components/PetalBackground";
import ScrollProgress from "@/components/ScrollProgress";
import EnvelopeIntro from "@/components/EnvelopeIntro";
import BgmButton from "@/components/BgmButton";
import ThemePicker from "@/components/ThemePicker";
import CoverSection from "@/components/CoverSection";
import GreetingSection from "@/components/GreetingSection";
import GallerySection from "@/components/GallerySection";
import DateSection from "@/components/DateSection";
import LocationSection from "@/components/LocationSection";
import TransportSection from "@/components/TransportSection";
import RsvpSection from "@/components/RsvpSection";
import GuestBookSection from "@/components/GuestBookSection";
import PhotoUploadSection from "@/components/PhotoUploadSection";
import AccountSection from "@/components/AccountSection";
import ContactSection from "@/components/ContactSection";
import ShareSection from "@/components/ShareSection";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <main className="min-h-screen bg-paper-deep">
      <PetalBackground />
      <div className="relative z-10">
        <div className="hidden sm:block fixed inset-0 -z-10 pc-bg" aria-hidden="true" />
        <ScrollProgress />
        <EnvelopeIntro />
        <BgmButton />
        <ThemePicker />
        <div className="max-w-[480px] mx-auto sm:shadow-2xl sm:shadow-black/10">
          <CoverSection />
          <SectionDivider />
          <GreetingSection />
          <SectionDivider />
          <GallerySection />
          <SectionDivider />
          <DateSection />
          <SectionDivider />
          <LocationSection />
          <SectionDivider />
          <TransportSection />
          <SectionDivider />
          <RsvpSection />
          <SectionDivider />
          <GuestBookSection />
          <SectionDivider />
          <PhotoUploadSection />
          <SectionDivider />
          <AccountSection />
          <SectionDivider />
          <ContactSection />
          <SectionDivider />
          <ShareSection />
        </div>
      </div>
    </main>
  );
}
