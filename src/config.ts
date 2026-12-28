export const config = {
  groom: { name: "배동연", nameEn: "Bae Dongyeon", phone: "010-7317-0103", father: "배선봉", mother: "조정옥" },
  bride: { name: "주수민", nameEn: "Ju Sumin", phone: "010-3974-7105", father: "주영호", mother: "김미현" },
  wedding: {
    date: "2027-05-01",
    time: "14:00",
    venueName: "라마다 신도림 호텔 하늘정원 홀",
    venueNameEn: "Ramada Seoul Sindorim – Haneul Garden Hall",
    venueAddress: "서울특별시 구로구 신도림로 11",
    venueAddressEn: "11 Sindorim-ro, Guro-gu, Seoul",
    venueDetail: "라마다 신도림 호텔 최상층 하늘정원 홀",
    venueDetailEn: "Haneul Garden Hall, Top Floor, Ramada Seoul Sindorim",
    lat: 37.5086,
    lng: 126.8894,
  },
  accounts: [
    { owner: "groom", bank: "신한은행", number: "110-337-681625", name: "배동연", kakaoPayUrl: "", tossUrl: "" },
    { owner: "bride", bank: "우리은행", number: "1002-757-438411", name: "주수민", kakaoPayUrl: "", tossUrl: "" },
  ],
  googleMapsUrl: "https://maps.app.goo.gl/M72wT1UT3egV4dK26",
  naverMapsUrl: "https://naver.me/5rewGPby",
  greetingMessage: "저희 두 사람이 사랑으로 하나가 되는 날\n함께 자리해 주시면 감사하겠습니다.",
  kakaoApiKey: process.env.NEXT_PUBLIC_KAKAO_API_KEY ?? "",
  galleryImages: [
    "/images/placeholder-1.svg",
    "/images/placeholder-2.svg",
    "/images/placeholder-3.svg",
  ],
  bgmUrl: "/bgm.mp3",
  paperSoundUrl: "", // set to "/sounds/paper.mp3" to enable file playback
  afterPartyTime: "", // e.g. "3:00 PM" — leave empty to show "Details to follow"
};
