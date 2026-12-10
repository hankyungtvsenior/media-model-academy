const SITE_CONTENT = {
  brand: {
    english: "K-SENIOR MEDIA MODEL ACADEMY",
    korean: "K-시니어 미디어 모델 아카데미",
    sub: "한국경제TV × SFMA",
    logo: "assets/academy_logo.png",
    logoAlt: "K-시니어 미디어 모델 아카데미"
  },

  ars: {
    title: "ARS 결제 안내",
    message: "02-3490-4600"
  },

  // 메인 페이지 접속 시 기존 히어로 사진이 팝업에서도 순서대로 표시됩니다.
  // enabled: false로 변경하면 팝업이 꺼지고 본문 슬라이드는 그대로 유지됩니다.
  popup: {
    enabled: true,
    videoSrc: "assets/popup_video.mp4", // GitHub에 업로드한 MP4 경로
    loop: true // 영상이 끝나면 처음부터 반복. 한 번만 재생하려면 false
  },

  hero: {
    eyebrow: "NEW STAGE, NEW BEGINNING",
    title: "우리는 지금도\n심장이 뛴다.",
    description: "한국경제TV와 SFMA가 함께하는 15주 전문 교육.\n모델 워킹부터 방송·미디어 현장 경험까지, 새로운 무대를 준비합니다.",
    primaryButton: "2기 모집 안내",
    secondaryButton: "아카데미 소개"
  },

  quickInfo: {
    audition: "2기 교육생 모집 중",
    capacity: "최종 20명 선발",
    course: "15주 전문과정",
    deadline: "1월 13일(수) 23:59까지"
  },

  academy: {
    headline: "새로운 도전과 아름다운 인생 2막을 함께합니다.",
    quote: "심장 뛰는 꿈의 무대가 펼쳐진다",
    text1: "K-시니어 미디어 모델 아카데미는 패션·방송·라이프스타일 분야를 아우르는 시니어 전문 아카데미입니다.",
    text2: "한국경제TV의 미디어 역량과 사단법인 시니어패션모델협회의 전문성을 바탕으로 패션모델, 방송·미디어, 이미지 메이킹, 스피치 등 다양한 교육과 현장 경험을 제공하고 시니어 세대의 새로운 가능성을 응원합니다."
  },

  features: [
    { title: "미디어 실전 경험", text: "한국경제TV의 방송·미디어 환경을 바탕으로 실제 콘텐츠 제작과 현장 경험의 기회를 제공합니다." },
    { title: "시니어 모델 전문 교육", text: "워킹, 포즈, 이미지 메이킹 등 모델 활동에 필요한 핵심 역량을 단계적으로 익힙니다." },
    { title: "함께하는 활동 경험", text: "교육 과정에서 촬영·행사 등 다양한 현장 경험을 함께합니다." }
  ],

  curriculum: [
    { title: "모델 워킹", text: "기본 자세부터 런웨이 워킹까지 단계별 실습" },
    { title: "포즈 & 표현", text: "카메라와 무대에서 자연스럽게 자신을 표현하는 방법" },
    { title: "이미지 메이킹", text: "개인의 강점을 살리는 스타일과 이미지 연출" },
    { title: "스피치", text: "방송과 대외 활동에 필요한 발성, 전달력, 자신감 훈련" },
    { title: "방송·미디어", text: "카메라 적응과 방송 콘텐츠 참여를 위한 실전 교육" },
    { title: "실전 무대", text: "교육 내용을 종합해 무대와 촬영 환경에서 실전 적용" }
  ],

  benefits: [
    { title: "방송 콘텐츠 직접 참여", text: "한국경제TV 각종 방송 콘텐츠 제작에 직접 참여할 수 있는 기회를 제공합니다." },
    { title: "SFMA 무료 회원가입", text: "사단법인 시니어패션모델협회(SFMA) 무료 회원가입 혜택을 제공합니다." },
    { title: "다양한 모델 활동 경험", text: "교육 과정 중 패션·모델 관련 다양한 활동을 경험할 수 있도록 지원합니다." },
    { title: "전문 아카데미 교육", text: "패션모델, 방송·미디어, 이미지 메이킹, 스피치 등 전문 교육 프로그램을 제공합니다." },
    { title: "K시니어 ONE봉사단 우선가입", text: "한국경제TV × SFMA K시니어 ONE봉사단 우선가입 기회를 제공합니다." },
    { title: "카메라 테스트 방송촬영", text: "카메라 테스트 방송촬영 기회를 제공합니다." }
  ],

instructors: [
  {
    name: "윤일향",
    role: "사단법인 시니어패션모델협회 이사장",
    photos: [
      "assets/instructors/instructor1-1.jpg",
      "assets/instructors/instructor1-2.jpg"
    ],
    career: [
      "사단법인 K뷰티연합회 의장",
      "서울특별시 성동구립미술관 건립추진위원회 위원",
      "용인대학교 대학원 경영학 박사",
      "성동문화재단 「크리에이티브 X 성수」 기획위원회 위원",
      "서울특별시 성동구의회 의장·국회의원·성동구청장 표창"
    ]
  },

  {
    name: "오시은",
    role: "패션모델 · 워킹교육 강사 · 패션/브랜드 콘텐츠 전문강사",
    photos: [
      "assets/instructors/instructor2-1.jpg",
      "assets/instructors/instructor2-2.jpg"
    ],
    career: [
      "동덕여자대학교 모델과 졸업",
      "프리랜서 패션모델 및 모델 워킹교육 강사",
      "SFMA·ELITE MODEL AGENCY 등 모델 워킹 및 교육 진행",
      "Marc Jacobs·Dior·Prada 등 국내외 패션쇼 참여",
      "ELLE·COSMOPOLITAN·BAZAAR·VOGUE GIRL 등 패션 미디어 활동",
      "브랜드 광고·매거진·주얼리쇼 등 다수 프로젝트 참여"
    ]
  },

  {
    name: "황정환",
    role: "패션모델 · 패션/미디어 콘텐츠 모델",
    photos: [
      "assets/instructors/instructor3-1.jpg",
      "assets/instructors/instructor3-2.jpg"
    ],
    career: [
      "국내외 패션위크 및 브랜드 런웨이 다수 참여",
      "서울패션위크·밀라노 패션위크 등 패션쇼 활동",
      "브랜드 룩북 및 패션필름 모델 다수 참여",
      "광고·CF·방송 등 미디어 콘텐츠 출연",
      "국내외 아티스트 뮤직비디오 다수 출연",
      "패션·광고·영상 콘텐츠 전반에서 모델 활동"
    ]
  }
],

  recruitment: {
    title: "K-시니어 미디어 모델 아카데미 2기 교육생 모집",
    subtitle: "만 45세 이상 대한민국 거주자를 대상으로 2기 교육생을 모집합니다. 신청 마감 후 카메라 테스트 및 오리엔테이션을 거쳐 최종 20명을 선발합니다.",
    items: [
      { label: "모집 대상", value: "만 45세 이상 · 대한민국 거주자 누구나" },
      { label: "신청 기간", value: "2027년 1월 13일(수) 23:59까지" },
      { label: "카메라 테스트 & 오리엔테이션", value: "2027년 1월 23일(토) · 한국경제TV 스튜디오" },
      { label: "장소", value: "서울 중구 청파로 463 한국경제TV 스튜디오" },
      { label: "모집 인원", value: "최종 20명 선발 · 변동 가능" },
      { label: "교육 기간", value: "2027년 2월 6일(토) ~ 5월 15일(토)" },
      { label: "참가비", value: "수강료 200만원" },
      { label: "유의 사항", value: "연휴 기간에는 수강 요일이 변동될 수 있음" }
    ],
    originalPrice: "",
    specialPrice: "수강료 200만원",
    priceNote: "아래 참가신청서를 작성해 주시기 바랍니다. 작성해 주신 내용은 오디션 심사 및 참가자 선발을 위해 활용됩니다.",
    benefits: [
      "한국경제TV 각종 방송 콘텐츠 제작 직접 참여",
      "사단법인 시니어패션모델협회(SFMA) 무료 회원가입",
      "다양한 모델 활동 지원",
      "전문 아카데미 교육 프로그램 제공",
      "한국경제TV × SFMA K-시니어 ONE봉사단 우선가입",
      "카메라 테스트 방송촬영"
    ],
    notes: [
      "카메라 테스트 및 오리엔테이션은 2027년 1월 23일 토요일 한국경제TV 스튜디오에서 진행됩니다.",
      "모집 인원은 운영 사정에 따라 변동될 수 있습니다.",
      "교육은 15주 과정으로 진행되며 연휴 기간에는 수강 요일이 변동될 수 있습니다."
    ]
  },

  application: {
    enabled: true,
    deadline: "2027-01-14T00:00:00+09:00",
    title: "2기 교육생 모집 중",
    description: "신청 마감은 2027년 1월 13일(수) 23:59까지이며, 카메라 테스트 및 오리엔테이션은 1월 23일(토) 한국경제TV 스튜디오에서 진행됩니다.",
    privacyNote: "작성해 주신 내용은 오디션 심사 및 참가자 선발을 위해 활용됩니다.",
    buttonText: "2기 참가 신청하기",
    applicationUrl: "https://form.naver.com/response/FJpWrrxkt9h"
  },

  analytics: { measurementId: "" },
  contact: {
    wowtvPhone: "02-6676-0448",
    sfmaPhone: "010-4214-7787",
    wowtvUrl: "https://www.wowtv.co.kr/",
    sfmaUrl: "https://www.sfma.kr/",
    instagramUrl: "https://www.instagram.com/hankyungsenior/",
    youtubeUrl: "https://www.youtube.com/@한경시니어모델",
    email: "",
    address: ""
  },

  sponsors: [
    { name: "300water", logo: "assets/sponsors/300water_logo.png", url: "https://www.saranghaewater.kr/" },
    { name: "ceradental", logo: "assets/sponsors/ceradental_logo.png", url: "https://www.ceradento.com/" },
    { name: "coreana", logo: "assets/sponsors/coreana_logo.png", url: "https://www.coreana.com/" },
    { name: "HP", logo: "assets/sponsors/HP_logo.png", url: "https://jbaelaw.com/" },
    { name: "KENICHI_STUDIO", logo: "assets/sponsors/KENICHI_STUDIO_logo.png", url: "" },
    { name: "ledas", logo: "assets/sponsors/ledas_logo.png", url: "https://www.kbjledas.com/new/main/main.php" },
    { name: "NG", logo: "assets/sponsors/NG_logo.png", url: "" },
    { name: "pepsday", logo: "assets/sponsors/PepsDay_logo.png", url: "" },
    { name: "Tonce", logo: "assets/sponsors/tonce_logo.png", url: "https://tonce.co/" },
    { name: "erutan", logo: "assets/sponsors/erutan_logo.png", url: "https://erutan.co.kr/" },
  ],

  footer: {
    message: "여러분의 새로운 도전과 멋진 시작을 응원합니다.",
    wowtvLogo: "assets/sponsors/hankyungtv.png",
    sfmaLogo: "assets/sponsors/sfma.png"
  }
};
