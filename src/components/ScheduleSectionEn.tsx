import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

function timeFrom24(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${ampm}`;
}

export default function ScheduleSectionEn() {
  const ceremonyTime = timeFrom24(config.wedding.time);
  const afterPartyTime = config.afterPartyTime || "Details to follow";

  const events = [
    {
      time: ceremonyTime,
      title: "Wedding Ceremony",
      description: `${config.wedding.venueName}\n${config.wedding.venueDetail}`,
    },
    {
      time: "2:30 PM (approx.)",
      title: "Group Photos (원판사진)",
      description:
        "Right after the ceremony, group photos are taken — family first, then friends. Please stay nearby; you will be called by name or group!",
    },
    {
      time: "3:00 PM (approx.)",
      description: "Buffet reception — enjoy food, drinks, and time with the couple",
      title: "Reception & Buffet",
    },
    {
      time: afterPartyTime,
      title: "After Party",
      description: "Casual drinks and celebration with close friends",
    },
  ];

  return (
    <section className="bg-paper-deep py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Wedding Day" ko="Schedule" />

        <RevealWrapper delay={1} className="mt-8">
          <p className="text-center text-faint text-xs tracking-widest mb-8">
            {new Date(config.wedding.date).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-line" />

            {events.map((ev, i) => (
              <div key={i} className={`relative ${i < events.length - 1 ? "mb-8" : ""}`}>
                <div className="absolute -left-4 top-1 w-2.5 h-2.5 rounded-full bg-rose border-2 border-paper-deep" />
                <div className="bg-card border border-line rounded-sm p-4 shadow-sm">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="font-serif text-ink-bright text-sm tracking-wide">
                      {ev.title}
                    </span>
                    <span className="font-display italic text-gold text-xs">{ev.time}</span>
                  </div>
                  <p className="text-soft text-xs leading-relaxed whitespace-pre-line">
                    {ev.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
