const routes = {
  "north": [
    {
      "id": "bugok-bugok",
      "name": "부곡 · 영산",
      "url": "http://www.masantr.com/data/bugok.htm",
      "stops": [
        "영산",
        "부곡"
      ],
      "group": "bugok",
      "endpoint": "부곡"
    },
    {
      "id": "bugok-local",
      "name": "창녕 국도 · 영산 · 남지",
      "url": "http://www.masantr.com/data/bugok.htm",
      "stops": [
        "남지",
        "송진",
        "도천",
        "영산",
        "명리",
        "계성",
        "창녕"
      ],
      "group": "bugok",
      "endpoint": "창녕"
    },
    {
      "id": "bugok-changnyeong",
      "name": "창녕 · 남지",
      "url": "http://www.masantr.com/data/bugok.htm",
      "stops": [
        "창녕",
        "남지",
        "영산"
      ],
      "group": "bugok",
      "endpoint": "창녕"
    },
    {
      "id": "haman-haman",
      "name": "함안",
      "url": "http://www.masantr.com/data/haman.htm",
      "stops": [
        "함안",
        "가야주공",
        "함안중고교"
      ],
      "group": "haman",
      "endpoint": "함안"
    },
    {
      "id": "haman-gunbuk",
      "name": "군북 · 함안",
      "url": "http://www.masantr.com/data/haman.htm",
      "stops": [
        "군북",
        "함안"
      ],
      "group": "haman",
      "endpoint": "군북"
    },
    {
      "id": "hapcheon-uiryeong",
      "name": "의령",
      "url": "http://www.masantr.com/data/hapcheon.htm",
      "stops": [
        "월촌",
        "정암",
        "의령"
      ],
      "group": "hapcheon",
      "endpoint": "의령"
    },
    {
      "id": "hapcheon-hapcheon",
      "name": "합천",
      "url": "http://www.masantr.com/data/hapcheon.htm",
      "stops": [
        "가례",
        "칠곡",
        "대의",
        "삼가",
        "쌍백",
        "대양",
        "합천"
      ],
      "group": "hapcheon",
      "endpoint": "합천"
    },
    {
      "id": "hapcheon-sinban",
      "name": "신반",
      "url": "http://www.masantr.com/data/hapcheon.htm",
      "stops": [
        "대산",
        "송도",
        "지정",
        "태부",
        "세간",
        "신반"
      ],
      "group": "hapcheon",
      "endpoint": "신반"
    },
    {
      "id": "jinju",
      "name": "진주",
      "url": "http://www.masantr.com/data/jinju.htm",
      "endpoint": "진주"
    },
    {
      "id": "hamyang",
      "name": "산청 · 함양",
      "url": "http://www.masantr.com/data/hamyang.htm",
      "stops": [
        "원지",
        "산청",
        "생초",
        "수동",
        "함양"
      ],
      "endpoint": "함양"
    },
    {
      "id": "geochang",
      "name": "거창 · 현풍 · 고령",
      "url": "http://www.masantr.com/data/geochang.htm",
      "stops": [
        "현풍",
        "고령",
        "쌍림",
        "분기",
        "묘산",
        "권빈",
        "거창"
      ],
      "suspended": true,
      "endpoint": "거창"
    },
    {
      "id": "sacheon",
      "name": "사천 · 삼천포",
      "url": "http://www.masantr.com/data/sacheon.htm",
      "stops": [
        "사천공항",
        "사천",
        "용현",
        "삼천포"
      ],
      "endpoint": "삼천포"
    },
    {
      "id": "namhai",
      "name": "남해 · 진교 · 곤양",
      "url": "http://www.masantr.com/data/namhai.htm",
      "stops": [
        "곤양",
        "진교",
        "미진A",
        "구곡",
        "양포",
        "대전방",
        "술상",
        "온방",
        "상촌",
        "대치",
        "연화동",
        "구노량",
        "남해대교",
        "덕신",
        "월곡",
        "차면",
        "방월",
        "대사",
        "가칭곡",
        "성산",
        "도마",
        "이어리",
        "풍산A",
        "심천",
        "남해"
      ],
      "aliases": [
        "노량"
      ],
      "endpoint": "남해"
    },
    {
      "id": "gimhai",
      "name": "김해 고속",
      "url": "http://www.masantr.com/data/gimhai.htm",
      "aliases": [
        "김해터미널",
        "김해"
      ],
      "endpoint": "김해"
    },
    {
      "id": "gimhailban",
      "name": "김해 140번 시내버스",
      "url": "http://www.masantr.com/data/gimhailban.htm",
      "stops": [
        "한전",
        "창원역",
        "진영",
        "김해터미널"
      ],
      "aliases": [
        "140번시내버스김해",
        "김해",
        "140번"
      ],
      "endpoint": "김해"
    },
    {
      "id": "yangsan",
      "name": "양산",
      "url": "http://www.masantr.com/data/yangsan.htm",
      "endpoint": "양산"
    },
    {
      "id": "milyang",
      "name": "밀양",
      "url": "http://www.masantr.com/data/milyang.htm",
      "stops": [
        "창원역",
        "동읍",
        "진영공설운동장",
        "이진캐스빌",
        "가술",
        "일동",
        "수산",
        "파서",
        "은산",
        "세천",
        "무름",
        "평촌",
        "예림",
        "밀양"
      ],
      "aliases": [
        "진영"
      ],
      "endpoint": "밀양"
    },
    {
      "id": "nongbustime1",
      "name": "중리 · 칠원 · 대산 · 남지 농어촌버스",
      "url": "http://www.masantr.com/data/nongbustime1.htm",
      "stops": [
        "GS자이",
        "검단",
        "계네",
        "구포",
        "기공",
        "남양",
        "남지",
        "내봉촌",
        "대산",
        "대티",
        "덕남",
        "두곡",
        "득소",
        "마산동",
        "부곡",
        "부촌",
        "사촌",
        "산정",
        "서촌",
        "수정그린",
        "신계",
        "신산",
        "야촌",
        "예곡",
        "오곡",
        "운곡",
        "유원",
        "이령",
        "이룡",
        "장암",
        "장포",
        "중리",
        "천계",
        "칠북",
        "칠서",
        "칠원",
        "호곡",
        "화천"
      ],
      "aliases": [
        "113-1번",
        "자이아파트",
        "자이A",
        "GS자이아파트"
      ]
    },
    {
      "id": "nongbustime2",
      "name": "중리 · 산인 · 함안 · 군북 농어촌버스",
      "url": "http://www.masantr.com/data/nongbustime2.htm",
      "stops": [
        "군북",
        "모곡",
        "산익",
        "산인",
        "삼봉",
        "신당",
        "용담",
        "입곡",
        "중리",
        "학산",
        "함안"
      ]
    },
    {
      "id": "ulsan",
      "name": "울산",
      "url": "http://www.masantr.com/data/ulsan.htm",
      "endpoint": "울산"
    },
    {
      "id": "busan-1",
      "name": "부산 서부(사상)",
      "url": "http://www.masantr.com/data/busan.htm",
      "stops": [
        "사상",
        "부산서부터미널"
      ],
      "aliases": [
        "부산사상",
        "서부산",
        "사상터미널",
        "부산서부버스터미널",
        "부산사상터미널",
        "부산서부시외버스터미널"
      ],
      "endpoint": "사상"
    },
    {
      "id": "busan-2",
      "name": "부산 동래 · 노포동",
      "url": "http://www.masantr.com/data/busan.htm",
      "stops": [
        "동래",
        "동래역",
        "동래전철역",
        "노포동",
        "부산종합터미널"
      ],
      "aliases": [
        "부산노포동",
        "부산동부",
        "노포터미널",
        "부산종합버스터미널",
        "부산노포",
        "노포",
        "부산동부터미널",
        "부산노포터미널"
      ],
      "endpoint": "노포동"
    },
    {
      "id": "geungbooktime-1",
      "name": "대구 서부정류장",
      "url": "http://www.masantr.com/data/geungbooktime.htm",
      "aliases": [
        "서대구",
        "대구서부터미널"
      ],
      "endpoint": "대구서부정류장",
      "serviceGrades": [
        "우등"
      ]
    },
    {
      "id": "geungbooktime-2",
      "name": "안동",
      "url": "http://www.masantr.com/data/geungbooktime.htm",
      "endpoint": "안동",
      "serviceGrades": [
        "우등"
      ]
    },
    {
      "id": "pohang",
      "name": "경주 · 포항",
      "url": "http://www.masantr.com/data/pohang.htm",
      "stops": [
        "양산",
        "경주",
        "포항"
      ],
      "endpoint": "포항"
    },
    {
      "id": "daijeon",
      "name": "대전 복합터미널",
      "url": "http://www.masantr.com/data/daijeon.htm",
      "aliases": [
        "대전복합",
        "대전"
      ],
      "endpoint": "대전복합"
    },
    {
      "id": "chungtime-cheongju",
      "name": "청주 · 남청주",
      "url": "http://www.masantr.com/data/chungtime.htm",
      "stops": [
        "청주",
        "남청주",
        "충북대병원"
      ],
      "group": "chungtime",
      "endpoint": "청주"
    },
    {
      "id": "chungtime-chungju",
      "name": "충주",
      "url": "http://www.masantr.com/data/chungtime.htm",
      "group": "chungtime",
      "endpoint": "충주"
    },
    {
      "id": "wonju-wonju",
      "name": "원주",
      "url": "http://www.masantr.com/data/wonju.htm",
      "group": "wonju",
      "endpoint": "원주"
    },
    {
      "id": "wonju-gangneung",
      "name": "동해 · 강릉",
      "url": "http://www.masantr.com/data/wonju.htm",
      "stops": [
        "동해",
        "강릉"
      ],
      "group": "wonju",
      "endpoint": "강릉"
    },
    {
      "id": "wonju-gohan",
      "name": "고한(사북)",
      "url": "http://www.masantr.com/data/wonju.htm",
      "stops": [
        "고한",
        "사북"
      ],
      "aliases": [
        "정선고한"
      ],
      "group": "wonju",
      "endpoint": "고한"
    },
    {
      "id": "bucheon",
      "name": "부천",
      "url": "http://www.masantr.com/data/bucheon.htm",
      "endpoint": "부천"
    },
    {
      "id": "incheon-city",
      "name": "인천터미널",
      "url": "http://www.masantr.com/data/incheon.htm",
      "aliases": [
        "인천",
        "인천시외버스터미널"
      ],
      "group": "incheon",
      "endpoint": "인천",
      "serviceGrades": [
        "우등",
        "프리미엄",
        "심야우등"
      ]
    },
    {
      "id": "incheon-airport",
      "name": "인천공항",
      "url": "http://www.masantr.com/data/incheon.htm",
      "aliases": [
        "인천국제공항",
        "인천공항1터미널",
        "인천공항2터미널",
        "인천공항제1터미널",
        "인천공항제2터미널",
        "인천공항T1",
        "인천공항T2"
      ],
      "group": "incheon",
      "endpoint": "인천공항"
    },
    {
      "id": "ansan",
      "name": "오산 · 수원 · 안산",
      "url": "http://www.masantr.com/data/ansan.htm",
      "stops": [
        "오산",
        "수원",
        "안산"
      ],
      "endpoint": "안산"
    },
    {
      "id": "jeonju-direct",
      "name": "전주 (진주 경유·무정차)",
      "url": "http://www.masantr.com/data/jeonju.htm",
      "group": "jeonju",
      "aliases": [
        "전주",
        "전주직통"
      ],
      "endpoint": "전주"
    },
    {
      "id": "jeonju-namwon",
      "name": "남원 · 전주",
      "url": "http://www.masantr.com/data/jeonju.htm",
      "stops": [
        "인월",
        "운봉",
        "남원",
        "전주"
      ],
      "group": "jeonju",
      "endpoint": "전주"
    },
    {
      "id": "iksan",
      "name": "익산 · 군산",
      "url": "http://www.masantr.com/data/iksan.htm",
      "stops": [
        "익산",
        "군산"
      ],
      "endpoint": "군산"
    },
    {
      "id": "goangyang",
      "name": "동광양 · 광양",
      "url": "http://www.masantr.com/data/goangyang.htm",
      "stops": [
        "동광양",
        "광양"
      ],
      "endpoint": "광양"
    },
    {
      "id": "sooncheon",
      "name": "순천 · 여수",
      "url": "http://www.masantr.com/data/sooncheon.htm",
      "stops": [
        "순천",
        "여천",
        "여수"
      ],
      "endpoint": "여수"
    }
  ],
  "south": [
    {
      "id": "tongyung-tongyeong",
      "name": "배둔 · 고성 · 통영",
      "url": "http://www.masantr.com/nambu/data/tongyung.htm",
      "stops": [
        "배둔",
        "고성",
        "통영",
        "충무"
      ],
      "group": "tongyung",
      "endpoint": "통영"
    },
    {
      "id": "tongyung-geoje",
      "name": "거제 고현 · 옥포 · 장승포",
      "url": "http://www.masantr.com/nambu/data/tongyung.htm",
      "stops": [
        "사곡",
        "고현",
        "옥포",
        "장승포",
        "거제"
      ],
      "aliases": [
        "거제장승포",
        "거제옥포",
        "거제고현"
      ],
      "group": "tongyung",
      "endpoint": "장승포"
    },
    {
      "id": "nambujinju",
      "name": "진주",
      "url": "http://www.masantr.com/nambu/data/nambujinju.htm",
      "stops": [
        "동전",
        "태봉",
        "진동",
        "지산",
        "진북",
        "암하",
        "임곡",
        "곡안",
        "동산",
        "양촌",
        "대정",
        "봉암",
        "발산",
        "길성",
        "가산",
        "한골",
        "수목원",
        "구리",
        "개암",
        "반성",
        "사봉",
        "진성",
        "국제대",
        "문산",
        "개양",
        "진주"
      ],
      "endpoint": "진주"
    },
    {
      "id": "nambuhaman",
      "name": "진동 · 함안 일반",
      "url": "http://www.masantr.com/nambu/data/nambuhaman.htm",
      "stops": [
        "진동",
        "연동",
        "부평",
        "대티",
        "대현",
        "봉곡",
        "참샘",
        "여항",
        "강명리",
        "함안읍",
        "이수정",
        "가야"
      ],
      "aliases": [
        "함안"
      ],
      "endpoint": "가야"
    },
    {
      "id": "nambunong-haman",
      "name": "중리 · 함안 농어촌버스",
      "url": "http://www.masantr.com/nambu/data/nambunong.htm",
      "stops": [
        "중리",
        "마산대",
        "산인",
        "함안",
        "군북"
      ],
      "group": "nambunong",
      "endpoint": "함안"
    },
    {
      "id": "nambunong-chirwon",
      "name": "중리 · 칠원 농어촌버스",
      "url": "http://www.masantr.com/nambu/data/nambunong.htm",
      "stops": [
        "중리",
        "칠원",
        "대산"
      ],
      "group": "nambunong",
      "endpoint": "칠원"
    },
    {
      "id": "nambuulsan",
      "name": "울산",
      "url": "http://www.masantr.com/nambu/data/nambuulsan.htm",
      "stops": [
        "덕계",
        "서창",
        "용당",
        "웅촌",
        "울산"
      ],
      "suspended": true,
      "endpoint": "울산"
    },
    {
      "id": "nambubusan-1",
      "name": "부산 서부(사상)",
      "url": "http://www.masantr.com/nambu/data/nambubusan.htm",
      "stops": [
        "사상",
        "부산서부터미널"
      ],
      "aliases": [
        "부산사상",
        "서부산",
        "사상터미널",
        "부산서부버스터미널",
        "부산사상터미널",
        "부산서부시외버스터미널"
      ],
      "endpoint": "사상"
    },
    {
      "id": "nambubusan-2",
      "name": "부산 동래 · 노포동",
      "url": "http://www.masantr.com/nambu/data/nambubusan.htm",
      "stops": [
        "동래",
        "동래역",
        "동래전철역",
        "노포동",
        "부산종합터미널"
      ],
      "aliases": [
        "부산노포동",
        "부산동부",
        "노포터미널",
        "부산종합버스터미널",
        "부산노포",
        "노포",
        "부산동부터미널",
        "부산노포터미널"
      ],
      "endpoint": "노포동"
    },
    {
      "id": "haiundai",
      "name": "부산 해운대",
      "url": "http://www.masantr.com/nambu/data/haiundai.htm",
      "stops": [
        "창원남산동",
        "해운대"
      ],
      "endpoint": "해운대"
    },
    {
      "id": "nambudaigu",
      "name": "대구 서부정류장",
      "url": "http://www.masantr.com/nambu/data/nambudaigu.htm",
      "aliases": [
        "서대구",
        "대구서부터미널"
      ],
      "endpoint": "대구서부정류장",
      "serviceGrades": [
        "우등"
      ]
    },
    {
      "id": "nambuseoul",
      "name": "서울 남부터미널",
      "url": "http://www.masantr.com/nambu/data/nambuseoul.htm",
      "aliases": [
        "서울남부",
        "남부터미널",
        "서울"
      ],
      "endpoint": "서울남부터미널",
      "serviceGrades": [
        "우등",
        "프리미엄"
      ]
    }
  ]
};
