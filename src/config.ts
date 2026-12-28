export const config = {
  groom: { name: "배동연", phone: "010-0000-0000", father: "배OO", mother: "김OO" },
  bride: { name: "주수민", phone: "010-0000-0000", father: "주OO", mother: "이OO" },
  wedding: {
    date: "2027-05-01",
    time: "12:00",
    venueName: "웨딩홀 이름",
    venueAddress: "서울시 OO구 OO로 00",
    venueDetail: "OO층 OO홀",
    lat: 37.5665,
    lng: 126.9780,
  },
  accounts: [
    { owner: "신랑 배동연", bank: "은행명", number: "000-0000-0000", kakaoPayUrl: "", tossUrl: "" },
    { owner: "신부 주수민", bank: "은행명", number: "000-0000-0000", kakaoPayUrl: "", tossUrl: "" },
  ],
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
