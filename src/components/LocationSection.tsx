"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Script from "next/script";
import { config } from "@/config";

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

export default function LocationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mapRef = useRef<HTMLDivElement>(null);

  const { venueName, venueAddress, venueDetail, lat, lng } = config.wedding;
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
        content: `<div style="padding:6px 10px;font-size:13px;color:#5D3A3A;">${venueName}</div>`,
      });
      infoWindow.open(map, marker);
    });
  }, [hasKakaoKey, lat, lng, venueName]);

  const kakaoMapUrl = `https://map.kakao.com/link/to/${encodeURIComponent(venueName)},${lat},${lng}`;
  const naverMapUrl = `https://map.naver.com/p/directions/-/-/-/car?c=${lng},${lat},15,0,0,0,dh`;
  const tmapUrl = `https://apis.openapi.sk.com/tmap/app/routes?appKey=&goalname=${encodeURIComponent(venueName)}&goalx=${lng}&goaly=${lat}`;

  return (
    <>
      {hasKakaoKey && (
        <Script
          src={`//dapi.kakao.com/v2/maps/sdk.js?appkey=${config.kakaoApiKey}&autoload=false`}
          strategy="beforeInteractive"
        />
      )}

      <section ref={ref} className="bg-white py-16">
        <div className="section-wrapper">
          <motion.h2
            className="text-primary text-2xl mb-8 text-center font-light tracking-widest"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            LOCATION
          </motion.h2>

          <motion.div
            className="rounded-2xl overflow-hidden aspect-[4/3] mb-6 shadow-sm"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {hasKakaoKey ? (
              <div ref={mapRef} className="w-full h-full" />
            ) : (
              <div className="w-full h-full bg-accent/30 flex items-center justify-center">
                <div className="text-center text-wedding-text/50">
                  <p className="text-4xl mb-2">🗺️</p>
                  <p className="text-sm">지도 영역</p>
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            className="text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-wedding-text font-medium text-lg">{venueName}</p>
            <p className="text-wedding-text/70 text-sm mt-1">{venueAddress}</p>
            <p className="text-wedding-text/60 text-sm">{venueDetail}</p>
          </motion.div>

          <motion.div
            className="flex gap-2 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {[
              { label: "카카오맵", url: kakaoMapUrl, color: "bg-yellow-400 text-yellow-900" },
              { label: "네이버맵", url: naverMapUrl, color: "bg-green-500 text-white" },
              { label: "T맵", url: tmapUrl, color: "bg-blue-500 text-white" },
            ].map(({ label, url, color }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${color} px-4 py-2 rounded-full text-sm font-medium shadow hover:shadow-md transition-all`}
              >
                {label}
              </a>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
