"use client";

import { useRef, useEffect } from "react";
import Script from "next/script";
import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

declare global {
  interface Window {
    kakao: {
      maps: {
        load: (callback: () => void) => void;
        LatLng: new (lat: number, lng: number) => unknown;
        Map: new (container: HTMLElement, options: { center: unknown; level: number }) => {
          setCenter: (latlng: unknown) => void;
        };
        Marker: new (options: { position: unknown }) => { setMap: (map: unknown) => void };
        InfoWindow: new (options: { content: string }) => {
          open: (map: unknown, marker: unknown) => void;
        };
      };
    };
  }
}

export default function LocationSectionEn() {
  const mapRef = useRef<HTMLDivElement>(null);
  const { venueName, venueNameEn, venueAddressEn, venueDetailEn, lat, lng } = config.wedding;
  const hasKakaoKey = !!config.kakaoApiKey;

  useEffect(() => {
    if (!hasKakaoKey || !mapRef.current) return;
    if (typeof window === "undefined" || !window.kakao?.maps) return;

    window.kakao.maps.load(() => {
      if (!mapRef.current) return;
      const center = new window.kakao.maps.LatLng(lat, lng);
      const map = new window.kakao.maps.Map(mapRef.current, { center, level: 4 });
      const marker = new window.kakao.maps.Marker({ position: center });
      marker.setMap(map);
      const infoWindow = new window.kakao.maps.InfoWindow({
        content: `<div style="padding:6px 10px;font-size:13px;color:#433e35;">${venueNameEn}</div>`,
      });
      infoWindow.open(map, marker);
    });
  }, [hasKakaoKey, lat, lng, venueNameEn]);

  const googleMapsUrl = config.googleMapsUrl || `https://maps.google.com/maps?q=${lat},${lng}`;
  const appleMapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(venueName)}&ll=${lat},${lng}`;
  const naverMapUrl = config.naverMapsUrl || `https://map.naver.com/p/directions/-/-/-/car?c=${lng},${lat},15,0,0,0,dh`;

  return (
    <>
      {hasKakaoKey && (
        <Script
          src={`//dapi.kakao.com/v2/maps/sdk.js?appkey=${config.kakaoApiKey}&autoload=false`}
          strategy="beforeInteractive"
        />
      )}

      <section className="bg-paper py-16 px-6">
        <div className="max-w-sm mx-auto">
          <SectionHeader en="The Ceremony" ko="Venue" />

          <RevealWrapper delay={1} className="mt-8">
            <div className="rounded-sm overflow-hidden aspect-[4/3] mb-6 border border-line">
              {hasKakaoKey ? (
                <div ref={mapRef} className="w-full h-full" />
              ) : (
                <div className="w-full h-full bg-paper-deep flex items-center justify-center">
                  <div className="text-center text-soft">
                    <p className="text-4xl mb-2">🗺️</p>
                    <p className="text-sm">Map</p>
                  </div>
                </div>
              )}
            </div>
          </RevealWrapper>

          <RevealWrapper delay={2} className="text-center mb-6">
            <p className="font-serif text-ink-bright font-normal text-lg tracking-wide">{venueNameEn}</p>
            <p className="text-soft text-sm mt-1">{venueAddressEn}</p>
            <p className="text-faint text-sm">{venueDetailEn}</p>
          </RevealWrapper>

          <RevealWrapper delay={3} className="flex gap-2 justify-center flex-wrap">
            {[
              { label: "Google Maps", url: googleMapsUrl },
              { label: "Apple Maps", url: appleMapsUrl },
              { label: "Naver Maps", url: naverMapUrl },
            ].map(({ label, url }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-rose text-rose hover:bg-rose hover:text-white transition-colors px-4 py-2 text-sm tracking-widest"
              >
                {label}
              </a>
            ))}
          </RevealWrapper>
        </div>
      </section>
    </>
  );
}
