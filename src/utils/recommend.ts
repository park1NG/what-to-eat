import menus from '../data/menus';
import { Situation, Spiciness, Mood, Recommendation, Selections } from '../types';

const reasonsByMood: Record<Mood, string> = {
  '피곤함': '피로를 풀어줄 부드럽고 따뜻한 음식을 추천했습니다',
  '신남': '신나는 기분에 어울리는 풍미 좋은 음식을 추천했습니다',
  '우울함': '마음을 따뜻하게 해줄 위로 받는 음식을 추천했습니다',
  '배고픔': '든든하게 배를 채워줄 푸짐한 음식을 추천했습니다',
  '가볕게 먹고 싶음': '가볍지만 만족도 높은 음식을 추천했습니다',
  '든든하게 먹고 싶음': '든든하게 먹을 수 있는 푸짐한 음식을 추천했습니다',
};

const commentsByMood: Record<Mood, string> = {
  '피곤함': '오늘 하루 수고했어요. 따뜻한 한 끼로 피로를 풀어보세요.',
  '신남': '좋은 기분이 더 좋아질 맛있는 음식이에요!',
  '우울함': '맛있는 것 먹으면 기분이 좋아져요. 화이팅!',
  '배고픔': '우와, 정말 배고프시네요! 이 음식이 최고의 선택이에요.',
  '가볕게 먹고 싶음': '가볍지만 영양 만점, 딱 좋은 크기의 음식입니다.',
  '든든하게 먹고 싶음': '든든하게 배를 채울 수 있는 최고의 음식이에요!',
};

// 기분별 포만감 선호도
const fullnessByMood: Record<Mood, 'light' | 'normal' | 'heavy'> = {
  '피곤함': 'normal',
  '신남': 'normal',
  '우울함': 'heavy',
  '배고픔': 'heavy',
  '가볕게 먹고 싶음': 'light',
  '든든하게 먹고 싶음': 'heavy',
};

// 상황별 선호 속성
const situationPreferences: Record<Situation, {
  prepTime?: 'quick' | 'normal' | 'slow';
  companionable?: 'solo' | 'sharing' | 'group';
  bonus: number;
}> = {
  '혼밥': { companionable: 'solo', bonus: 0 },
  '친구랑': { companionable: 'sharing', bonus: 5 },
  '데이트': { companionable: 'solo', bonus: 5 },
  '야근 후': { prepTime: 'quick', bonus: 8 },
  '집에서': { prepTime: 'quick', bonus: 3 },
  '배달': { bonus: 4 },
  '회사 점심': { prepTime: 'quick', companionable: 'solo', bonus: 10 },
};

// 맵기 매칭 보너스
function getSpicynessBonus(menuSpicy: number, userSpicy: Spiciness): number {
  const spicyLevelMap: Record<Spiciness, number> = {
    '안 매움': 0,
    '살짝 매움': 1,
    '매움': 2,
    '아주 매움': 3,
  };

  const userLevel = spicyLevelMap[userSpicy];
  const diff = Math.abs(menuSpicy - userLevel);

  if (diff === 0) return 8; // 완벽한 매치
  if (diff === 1) return 4; // 거의 맞음
  return 0; // 안 맞음
}

export function getRecommendation(selections: Selections, excludeMenus: string[] = []): Recommendation {
  let filtered = menus;

  // 카테고리로 필터링
  if (selections.category) {
    filtered = filtered.filter(m => m.category === selections.category);
  }

  // 이미 추천한 메뉴 제외
  filtered = filtered.filter(m => !excludeMenus.includes(m.name));

  // 필터링된 메뉴가 없으면 모든 메뉴에서 선택
  if (filtered.length === 0) {
    filtered = menus.filter(m => !excludeMenus.includes(m.name));
  }

  // 기본 점수를 바탕으로 가중치 계산
  const scored = filtered.map(menu => {
    let score = menu.baseScore;

    // 기분에 맞는 포만감 선호도 반영
    if (selections.mood) {
      const preferredFullness = fullnessByMood[selections.mood];
      if (menu.fullness === preferredFullness) {
        score += 5;
      }
    }

    // 상황에 맞는 조건 반영
    if (selections.situation) {
      const pref = situationPreferences[selections.situation];
      score += pref.bonus;

      if (pref.prepTime && menu.prepTime === pref.prepTime) {
        score += 5;
      }
      if (pref.companionable && menu.companionable === pref.companionable) {
        score += 4;
      }
    }

    // 맵기 매칭
    if (selections.spiciness) {
      score += getSpicynessBonus(menu.spicyLevel, selections.spiciness);
    }

    // 회사 점심 특별 처리
    if (selections.situation === '회사 점심' && menu.lunchFriendly) {
      score += 8;
    }

    score = Math.min(100, Math.max(0, score));
    return { menu, score };
  });

  // 가중치에 따라 랜덤 선택 (높은 점수일수록 선택될 확률 높음)
  const totalScore = scored.reduce((sum, item) => sum + item.score, 0);
  let random = Math.random() * totalScore;

  let selectedMenuData = scored[0];
  for (const item of scored) {
    random -= item.score;
    if (random <= 0) {
      selectedMenuData = item;
      break;
    }
  }

  const selectedMenu = selectedMenuData.menu;
  const satisfactionScore = Math.round(selectedMenuData.score);

  const mood = selections.mood || '배고픔';

  return {
    menu: selectedMenu.name,
    category: selectedMenu.category,
    reason: reasonsByMood[mood as Mood] || '당신의 입맛에 맞는 맛있는 음식을 추천했습니다',
    satisfaction: satisfactionScore,
    side: selectedMenu.side,
    comment: commentsByMood[mood as Mood] || '맛있게 즐겨보세요!',
  };
}

export function getRandomMenu(excludeMenus: string[] = []): Recommendation {
  const filtered = menus.filter(m => !excludeMenus.includes(m.name));
  const randomIndex = Math.floor(Math.random() * filtered.length);
  const selectedMenu = filtered[randomIndex];

  return {
    menu: selectedMenu.name,
    category: selectedMenu.category,
    reason: '오늘의 무작위 추천 메뉴입니다',
    satisfaction: selectedMenu.baseScore,
    side: selectedMenu.side,
    comment: '한번 도전해보는 것도 좋을 거예요!',
  };
}
