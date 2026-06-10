export interface MenuItem {
  name: string;
  category: '한식' | '일식' | '중식' | '양식' | '분식' | '야식' | '디저트' | '카페' | '이색요리';
  side: string;
  description: string;
  baseScore: number; // 1~100 기본 점수
  spicyLevel: 0 | 1 | 2 | 3 | 4; // 0: 안매움, 1: 살짝, 2: 중간, 3: 매움, 4: 아주매움
  fullness: 'light' | 'normal' | 'heavy'; // 포만감: 가벼움, 보통, 든든함
  prepTime: 'quick' | 'normal' | 'slow'; // 준비시간: 빠름, 보통, 느림
  companionable: 'solo' | 'sharing' | 'group'; // 식사 형태: 혼자, 나눔, 단체
  lunchFriendly: boolean; // 회사 점심에 적합한가
}

const menus: MenuItem[] = [
  // 한식 - 국물 요리
  { name: '육개장', category: '한식', side: '밥, 계란', description: '소고기의 풍미와 매운 국물의 깊은 맛이 밥과 완벽한 조화', baseScore: 87, spicyLevel: 2, fullness: 'heavy', prepTime: 'normal', companionable: 'solo', lunchFriendly: true },
  { name: '설렁탕', category: '한식', side: '밥, 김', description: '진하고 깔끔한 소고기 국물이 마음을 따뜻하게 해주는 클래식', baseScore: 85, spicyLevel: 0, fullness: 'heavy', prepTime: 'normal', companionable: 'solo', lunchFriendly: true },
  { name: '소머리국밥', category: '한식', side: '쌈장, 파', description: '부드러운 소 머리와 진한 육수가 만드는 향수 어린 맛', baseScore: 83, spicyLevel: 0, fullness: 'heavy', prepTime: 'normal', companionable: 'solo', lunchFriendly: true },
  { name: '선지국밥', category: '한식', side: '파, 고춧가루', description: '쫄깃한 선지와 풍부한 국물의 중독성 강한 조합', baseScore: 82, spicyLevel: 1, fullness: 'heavy', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '곱창전골', category: '한식', side: '밥, 채소', description: '담백하면서도 고소한 곱창과 끓는 국물의 매력', baseScore: 88, spicyLevel: 1, fullness: 'normal', prepTime: 'slow', companionable: 'group', lunchFriendly: false },
  { name: '김치찌개', category: '한식', side: '밥, 계란', description: '알싸한 매운맛과 짙은 국물이 밥을 소주리게 해주는 정석', baseScore: 84, spicyLevel: 2, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '된장찌개', category: '한식', side: '밥, 깍두기', description: '푸근한 국물과 함께 하는 엄마 손맛 같은 따뜻함', baseScore: 82, spicyLevel: 0, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '순두부찌개', category: '한식', side: '밥, 계란', description: '부드러운 순두부가 목구멍을 부드럽게 넘어가는 쾌감', baseScore: 80, spicyLevel: 2, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '청국장', category: '한식', side: '밥, 김', description: '진하고 개성 있는 맛이 중독성 있는 건강식', baseScore: 78, spicyLevel: 1, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '미역국', category: '한식', side: '밥, 김', description: '담백하고 부드러운 국물이 속을 편하게 해주는 음식', baseScore: 75, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },

  // 한식 - 덮밥/밥요리
  { name: '제육덮밥', category: '한식', side: '계란, 피클', description: '달콤 짭짤한 양념 제육이 밥과 어우러지는 든든한 한 끼', baseScore: 86, spicyLevel: 1, fullness: 'heavy', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '불고기덮밥', category: '한식', side: '계란, 야채', description: '달콤한 양념 소스에 밴 소고기의 풍미를 느껴보세요', baseScore: 85, spicyLevel: 0, fullness: 'heavy', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '계란덮밥', category: '한식', side: '된장국', description: '따뜻한 밥 위에 부드러운 계란이 살살 녹는 신세계', baseScore: 79, spicyLevel: 0, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '비빔밥', category: '한식', side: '계란, 미역국', description: '다양한 색감의 나물과 계란이 올려진 알록달록한 비빔밥', baseScore: 83, spicyLevel: 1, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '돌솥비빔밥', category: '한식', side: '미역국', description: '따뜻한 돌솥에서 지글거리는 음식의 향취와 고소함', baseScore: 86, spicyLevel: 1, fullness: 'heavy', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '어죽', category: '한식', side: '밥, 김', description: '진하고 부드러운 생선 풍미의 고급 요리', baseScore: 81, spicyLevel: 0, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '계란죽', category: '한식', side: '김, 당근', description: '부드럽고 따뜻한 죽이 주는 위로의 맛', baseScore: 76, spicyLevel: 0, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },

  // 한식 - 구이/찜
  { name: '갈비', category: '한식', side: '상추, 쌈장', description: '연한 소고기를 입 안에서 살살 녹이는 황제의 맛', baseScore: 92, spicyLevel: 0, fullness: 'heavy', prepTime: 'slow', companionable: 'group', lunchFriendly: false },
  { name: '돼지불고기', category: '한식', side: '쌈, 된장', description: '고소한 돼지고기의 직관적이고 중독성 있는 맛', baseScore: 87, spicyLevel: 0, fullness: 'heavy', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },
  { name: '닭계장', category: '한식', side: '밥, 계란', description: '부드러운 닭고기와 매콤한 양념의 조화', baseScore: 84, spicyLevel: 2, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '꼬막무침', category: '한식', side: '쌀밥', description: '작고 쫄깃한 꼬막의 신선한 맛과 초간장의 조화', baseScore: 79, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'sharing', lunchFriendly: false },
  { name: '전', category: '한식', side: '초간장', description: '바삭한 식감과 다양한 재료의 맛의 향연', baseScore: 80, spicyLevel: 0, fullness: 'light', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },

  // 한식 - 기타
  { name: '김밥', category: '분식', side: '계란, 튀김', description: '정성 가득 담아 둥글게 만든 한국식 편의식의 정석', baseScore: 77, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '주먹밥', category: '분식', side: '피클', description: '손으로 만든 정성이 깃든 따뜻한 한 끼', baseScore: 76, spicyLevel: 0, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '소불고기', category: '한식', side: '쌈, 된장, 밥', description: '신선하고 연한 소고기의 고급스러운 맛', baseScore: 89, spicyLevel: 0, fullness: 'heavy', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },

  // 일식
  { name: '오야코동', category: '일식', side: '미소국', description: '달달한 간장 베이스와 부드러운 계란이 피곤한 날 부담 없이 먹기 좋습니다', baseScore: 80, spicyLevel: 0, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '규동', category: '일식', side: '미소국, 무절임', description: '부드러운 소고기와 양파의 단맛이 입안에서 춤을 추는 경험', baseScore: 83, spicyLevel: 0, fullness: 'heavy', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '돈카츠', category: '일식', side: '양배추, 소스', description: '바삭한 튀김옷을 깨물면 나오는 육즙이 일품인 일본식 돈까스', baseScore: 84, spicyLevel: 0, fullness: 'heavy', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '돼지국밥', category: '일식', side: '계란, 김', description: '진한 국물과 부드러운 돼지고기의 일본식 감성', baseScore: 82, spicyLevel: 0, fullness: 'heavy', prepTime: 'normal', companionable: 'solo', lunchFriendly: true },
  { name: '라멘', category: '일식', side: '계란, 숙주', description: '진한 국물과 쫄깃한 면발이 완벽하게 어울리는 중독성 강한 음식', baseScore: 85, spicyLevel: 1, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: true },
  { name: '톤코츠라멘', category: '일식', side: '계란, 숙주', description: '돼지뼈 육수의 진한 국물이 중독성 있는 거품 라멘', baseScore: 87, spicyLevel: 0, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '카레라이스', category: '일식', side: '피클', description: '부드럽고 은은한 향신료의 맛이 밥 위에서 피어나는 황홀함', baseScore: 81, spicyLevel: 1, fullness: 'heavy', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '초밥', category: '일식', side: '미소국', description: '신선한 재료의 맛을 그대로 살린 정통 일식의 정취', baseScore: 88, spicyLevel: 0, fullness: 'light', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },
  { name: '카라아게', category: '일식', side: '양배추, 소스', description: '겉은 바삭하고 안은 부드러운 일본식 치킨', baseScore: 85, spicyLevel: 0, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '우동', category: '분식', side: '계란', description: '탱탱한 면발이 부드러운 국물과 어울리는 일본식 국수', baseScore: 78, spicyLevel: 0, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: true },

  // 중식
  { name: '짜장면', category: '중식', side: '춘권', description: '진한 검은색 소스가 면을 감싸며 만드는 오묘한 맛', baseScore: 81, spicyLevel: 0, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '짬뽕', category: '중식', side: '계란', description: '톡 쏘는 맛과 해산물의 풍미가 어우러진 매운 국수', baseScore: 82, spicyLevel: 3, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: true },
  { name: '우육면', category: '중식', side: '깍두기', description: '쫄깃한 면발 위에 올려진 부드러운 소고기의 감칠맛', baseScore: 80, spicyLevel: 1, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: true },
  { name: '마라탕', category: '중식', side: '밥', description: '얼얼하고 뜨거운 맛이 중독적인 최신 트렌드 음식', baseScore: 83, spicyLevel: 4, fullness: 'normal', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },
  { name: '마라샹궈', category: '중식', side: '밥', description: '마라의 향과 다양한 재료의 조화가 깊은 맛의 중식요리', baseScore: 84, spicyLevel: 4, fullness: 'heavy', prepTime: 'slow', companionable: 'group', lunchFriendly: false },
  { name: '훠궈', category: '중식', side: '밥, 소스', description: '뜨거운 국물에 담근 신선한 재료의 맛과 온기', baseScore: 85, spicyLevel: 3, fullness: 'normal', prepTime: 'slow', companionable: 'group', lunchFriendly: false },
  { name: '볶음밥', category: '중식', side: '스프', description: '입맛대로 만들어지는 나만의 밥 한 그릇', baseScore: 79, spicyLevel: 1, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '탕수육', category: '중식', side: '계란수프', description: '바삭한 겉과 촉촉한 안이 조화를 이루는 중식의 대표 간식', baseScore: 82, spicyLevel: 0, fullness: 'normal', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },
  { name: '마파두부', category: '중식', side: '밥', description: '얼얼한 마라향과 맵고 진한 소스의 중식 정통 요리', baseScore: 80, spicyLevel: 3, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '오향장육', category: '중식', side: '밥, 소스', description: '향신료가 절인 부드러운 돼지고기의 깊은 맛', baseScore: 81, spicyLevel: 1, fullness: 'normal', prepTime: 'slow', companionable: 'sharing', lunchFriendly: false },

  // 양식
  { name: '파스타', category: '양식', side: '샐러드, 브레드', description: '쫄깃한 면발과 풍부한 소스의 이탈리안 감성', baseScore: 84, spicyLevel: 0, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '피자', category: '양식', side: '핫소스', description: '치즈의 신세계를 맛보는 순간의 행복', baseScore: 85, spicyLevel: 0, fullness: 'normal', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },
  { name: '햄버거', category: '양식', side: '감자튀김', description: '한 입 깨물 때의 육즙 터지는 그 느낌', baseScore: 81, spicyLevel: 0, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '핫도그', category: '양식', side: '감자튀김', description: '간단하지만 만족도 높은 야식의 정석', baseScore: 76, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '리조또', category: '양식', side: '샐러드', description: '부드럽고 크리미한 밥알이 입안에서 녹아드는 경험', baseScore: 83, spicyLevel: 0, fullness: 'normal', prepTime: 'slow', companionable: 'solo', lunchFriendly: false },
  { name: '스테이크', category: '양식', side: '야채, 감자', description: '고급스러운 소고기의 풍미를 온몸으로 느낄 수 있는 음식', baseScore: 90, spicyLevel: 0, fullness: 'heavy', prepTime: 'slow', companionable: 'solo', lunchFriendly: false },
  { name: '생선구이', category: '양식', side: '레몬, 야채', description: '신선한 생선의 담백함과 고급스러움', baseScore: 82, spicyLevel: 0, fullness: 'normal', prepTime: 'slow', companionable: 'solo', lunchFriendly: false },
  { name: '샌드위치', category: '양식', side: '스프', description: '신선한 야채와 단백질이 어우러진 건강한 한 끼', baseScore: 76, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '슈니첼', category: '양식', side: '감자, 야채', description: '얇게 두드려 튀긴 돼지고기의 유럽식 고급 요리', baseScore: 85, spicyLevel: 0, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },

  // 분식
  { name: '떡볶이', category: '분식', side: '계란, 어묵', description: '매콤한 양념에 빠진 쫄깃한 떡의 중독성', baseScore: 79, spicyLevel: 2, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '라볶이', category: '분식', side: '계란, 치즈', description: '라면과 떡볶이의 완벽한 콜라보레이션', baseScore: 81, spicyLevel: 2, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '떡국', category: '분식', side: '계란, 고기', description: '부드러운 떡과 맑은 국물의 소박한 맛', baseScore: 74, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '순대', category: '분식', side: '어묵, 떡', description: '쫄깃한 식감과 소박한 맛의 옛날식 정취', baseScore: 77, spicyLevel: 1, fullness: 'light', prepTime: 'quick', companionable: 'sharing', lunchFriendly: false },
  { name: '튀김', category: '분식', side: '국물', description: '바삭바삭한 옷을 입은 다양한 재료들의 향연', baseScore: 78, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '어묵탕', category: '분식', side: '밥', description: '담백한 어묵의 식감과 따뜻한 국물', baseScore: 73, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '국수', category: '분식', side: '계란, 야채', description: '시원한 국물의 여름식 대표 메뉴', baseScore: 75, spicyLevel: 0, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '냉면', category: '분식', side: '계란, 오이', description: '시원하고 쫄깃한 여름 별미의 정석', baseScore: 79, spicyLevel: 1, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '소창', category: '분식', side: '쌈장, 밥', description: '부드러운 소 창자의 식감과 담백한 맛', baseScore: 76, spicyLevel: 0, fullness: 'normal', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },

  // 야식
  { name: '치킨', category: '야식', side: '치즈소스, 콜라', description: '밤하늘 아래 즐기는 바삭한 치킨의 유혹', baseScore: 86, spicyLevel: 0, fullness: 'heavy', prepTime: 'quick', companionable: 'sharing', lunchFriendly: false },
  { name: '족발', category: '야식', side: '쌈채소, 소주', description: '진하고 고소한 맛이 밤 문화를 대표하는 음식', baseScore: 87, spicyLevel: 0, fullness: 'heavy', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },
  { name: '보쌈', category: '야식', side: '쌈장, 마늘', description: '신선한 고기와 신선한 쌈의 환상적인 만남', baseScore: 86, spicyLevel: 0, fullness: 'heavy', prepTime: 'normal', companionable: 'sharing', lunchFriendly: false },
  { name: '닭발', category: '야식', side: '콘, 순살', description: '매콤한 양념에 빠진 오동통한 닭발의 식감', baseScore: 83, spicyLevel: 2, fullness: 'light', prepTime: 'quick', companionable: 'sharing', lunchFriendly: false },
  { name: '골뱅이소면', category: '야식', side: '계란, 오징어', description: '쫄깃한 골뱅이와 부드러운 소면의 밤샘 최고의 짝꿍', baseScore: 81, spicyLevel: 2, fullness: 'normal', prepTime: 'quick', companionable: 'sharing', lunchFriendly: false },
  { name: '라면', category: '야식', side: '계란, 김', description: '야식의 정석이자 야심쟁이들의 에너지 충전소', baseScore: 77, spicyLevel: 1, fullness: 'normal', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '부추전', category: '야식', side: '소주', description: '바삭한 식감의 야식 애주가의 친구', baseScore: 78, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'sharing', lunchFriendly: false },
  { name: '호떡', category: '야식', side: '따뜻한 음료', description: '따뜻하고 달콤한 밤거리 간식', baseScore: 74, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '군만두', category: '야식', side: '초간장', description: '바삭한 겉과 쫄깃한 안의 조화', baseScore: 76, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'sharing', lunchFriendly: true },

  // 디저트
  { name: '와플', category: '디저트', side: '아이스크림, 시럽', description: '따뜻한 와플과 차가운 아이스크림의 온도차 대비', baseScore: 82, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '크로플', category: '디저트', side: '초콜릿소스', description: '크루아상과 와플의 신박한 조합이 만드는 식감의 예술', baseScore: 84, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '케이크', category: '디저트', side: '커피, 우유', description: '부드러운 스펀지와 달콤한 크림이 주는 행복감', baseScore: 81, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '티라미수', category: '디저트', side: '커피', description: '이탈리안의 정취가 담긴 우아한 디저트', baseScore: 83, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '아이스크림', category: '디저트', side: '토핑', description: '맛있는 순간을 한 입에 담은 정말 시원한 선택', baseScore: 79, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '빙수', category: '디저트', side: '응축우유, 팥', description: '여름날의 더위를 날려버리는 상큼한 맛', baseScore: 80, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '도넛', category: '디저트', side: '핫초콜릿', description: '부드러운 반죽과 달콤한 글레이징의 따뜻한 포옹', baseScore: 78, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '팬케이크', category: '디저트', side: '시럽, 버터', description: '푹신한 식감과 달콤한 맛의 브런치 정석', baseScore: 82, spicyLevel: 0, fullness: 'light', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '초콜릿브라우니', category: '디저트', side: '아이스크림', description: '진한 초콜릿의 진정한 팬을 위한 디저트', baseScore: 81, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '치즈케이크', category: '디저트', side: '딸기', description: '진하고 고급스러운 치즈의 맛', baseScore: 85, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },

  // 카페
  { name: '아메리카노', category: '카페', side: '없음', description: '깔끔하고 진한 커피의 정석', baseScore: 70, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '카페라떼', category: '카페', side: '없음', description: '부드러운 우유가 들어간 고급스러운 커피', baseScore: 72, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '카푸치노', category: '카페', side: '없음', description: '풍부한 크레마의 이탈리안 커피', baseScore: 73, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '에스프레소', category: '카페', side: '없음', description: '강한 카페인의 정통 이탈리안 방식', baseScore: 68, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '아이스커피', category: '카페', side: '없음', description: '차가운 여름 대표 커피 음료', baseScore: 71, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '핫초콜릿', category: '카페', side: '마시멜로우', description: '따뜻하고 달콤한 겨울 음료의 정석', baseScore: 75, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
  { name: '버터 커피', category: '카페', side: '없음', description: '고소한 버터가 들어간 특별한 커피', baseScore: 74, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: true },
  { name: '딸기 에이드', category: '카페', side: '없음', description: '시큼달콤한 여름 음료', baseScore: 73, spicyLevel: 0, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },

  // 이색요리
  { name: '훠궈', category: '이색요리', side: '밥, 소스', description: '중국식 샤브샤브의 정통 경험', baseScore: 85, spicyLevel: 2, fullness: 'normal', prepTime: 'slow', companionable: 'group', lunchFriendly: false },
  { name: '타코', category: '이색요리', side: '사워크림, 살사', description: '멕시코의 정취가 담긴 손으로 먹는 요리', baseScore: 80, spicyLevel: 1, fullness: 'normal', prepTime: 'quick', companionable: 'sharing', lunchFriendly: false },
  { name: '팟타이', category: '이색요리', side: '라임, 고추', description: '태국 스타일의 매콤달콤한 국수 요리', baseScore: 81, spicyLevel: 2, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '그린카레', category: '이색요리', side: '밥', description: '태국식 허브의 향과 맵기가 깊은 카레', baseScore: 82, spicyLevel: 3, fullness: 'normal', prepTime: 'normal', companionable: 'solo', lunchFriendly: false },
  { name: '마라빠오', category: '이색요리', side: '밥', description: '마라향이 가득한 중식 찐빵의 신선한 해석', baseScore: 79, spicyLevel: 3, fullness: 'light', prepTime: 'quick', companionable: 'solo', lunchFriendly: false },
];

export default menus;
