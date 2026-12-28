"use client";

import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const DEFAULT_PHONE = "010-0000-0000";

function downloadVCard(name: string, phone: string) {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${name}`,
    `TEL;TYPE=CELL:${phone}`,
    `NOTE:Baedong-Yeon & Ju Sumin Wedding — May 1, 2027`,
    "END:VCARD",
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ContactSectionEn() {
  const contacts = [
    { role: "Groom", name: config.groom.name, phone: config.groom.phone },
    { role: "Bride", name: config.bride.name, phone: config.bride.phone },
  ];

  return (
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Reach Us" ko="Contact" />

        <div className="mt-8 space-y-4">
          {contacts.map((c, i) => {
            const isDefault = c.phone === DEFAULT_PHONE;
            return (
              <RevealWrapper key={i} delay={(i + 1) as 0 | 1 | 2 | 3}>
                <div className="bg-card border border-line rounded-sm shadow-sm p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-faint text-xs mb-0.5 tracking-wider">{c.role}</p>
                      <p className="font-serif text-ink-bright tracking-wide">{c.name}</p>
                      <p className="text-soft text-sm">{c.phone}</p>
                    </div>
                    <a
                      href={`tel:${c.phone.replace(/-/g, "")}`}
                      className="border border-rose text-rose rounded-full w-11 h-11 flex items-center justify-center hover:bg-rose hover:text-card transition-colors text-lg"
                    >
                      📞
                    </a>
                  </div>
                  <button
                    onClick={() => !isDefault && downloadVCard(c.name, c.phone)}
                    disabled={isDefault}
                    className={`w-full border rounded-sm py-2 text-sm transition-all tracking-wider ${
                      isDefault
                        ? "border-line opacity-40 cursor-not-allowed text-faint"
                        : "border-line text-soft hover:border-rose hover:text-rose"
                    }`}
                  >
                    📋 Save Contact
                  </button>
                </div>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
