import ScrollProgress from "@/components/ScrollProgress";
import EnvelopeIntro from "@/components/EnvelopeIntro";
import BgmButton from "@/components/BgmButton";
import CoverSection from "@/components/CoverSection";
import GreetingSection from "@/components/GreetingSection";
import GallerySection from "@/components/GallerySection";
import DateSection from "@/components/DateSection";
import LocationSection from "@/components/LocationSection";
import TransportSection from "@/components/TransportSection";
import RsvpSection from "@/components/RsvpSection";
import GuestBookSection from "@/components/GuestBookSection";
import AccountSection from "@/components/AccountSection";
import ContactSection from "@/components/ContactSection";
import ShareSection from "@/components/ShareSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      <div className="hidden sm:block fixed inset-0 -z-10 pc-bg" aria-hidden="true" />
      <ScrollProgress />
      <EnvelopeIntro />
      <BgmButton />
      <div className="max-w-[480px] mx-auto sm:shadow-2xl sm:shadow-pink-100">
        <CoverSection />
        <GreetingSection />
        <GallerySection />
        <DateSection />
        <LocationSection />
        <TransportSection />
        <RsvpSection />
        <GuestBookSection />
        <AccountSection />
        <ContactSection />
        <ShareSection />
      </div>
    </main>
  );
}
