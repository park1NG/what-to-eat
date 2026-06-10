import { Category, Situation, Spiciness, Mood, Selections } from '../types';

interface SelectionSectionProps {
  selections: Selections;
  onSelectionsChange: (selections: Selections) => void;
}

const categories: Category[] = ['한식', '일식', '중식', '양식', '분식', '야식', '디저트', '카페', '이색요리'];
const situations: Situation[] = ['혼밥', '친구랑', '데이트', '야근 후', '집에서', '배달', '회사 점심'];
const spicinesses: Spiciness[] = ['안 매움', '살짝 매움', '매움', '아주 매움'];
const moods: Mood[] = ['피곤함', '신남', '우울함', '배고픔', '가볕게 먹고 싶음', '든든하게 먹고 싶음'];

export default function SelectionSection({ selections, onSelectionsChange }: SelectionSectionProps) {
  const handleCategoryChange = (category: Category) => {
    onSelectionsChange({ ...selections, category });
  };

  const handleSituationChange = (situation: Situation) => {
    onSelectionsChange({ ...selections, situation });
  };

  const handleSpicynessChange = (spiciness: Spiciness) => {
    onSelectionsChange({ ...selections, spiciness });
  };

  const handleMoodChange = (mood: Mood) => {
    onSelectionsChange({ ...selections, mood });
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
          당신을 위한 추천을 위해 선택해주세요
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* 음식 카테고리 */}
          <div className="space-y-4 animate-slideUp">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-3xl">🍱</span>음식 카테고리
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                    selections.category === category
                      ? 'bg-gradient-to-r from-primary to-pink-500 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-primary hover:shadow-md'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* 현재 상황 */}
          <div className="space-y-4 animate-slideUp">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-3xl">😊</span>현재 상황
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {situations.map(situation => (
                <button
                  key={situation}
                  onClick={() => handleSituationChange(situation)}
                  className={`py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                    selections.situation === situation
                      ? 'bg-gradient-to-r from-secondary to-teal-400 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-secondary hover:shadow-md'
                  }`}
                >
                  {situation}
                </button>
              ))}
            </div>
          </div>

          {/* 맵기 정도 */}
          <div className="space-y-4 animate-slideUp">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-3xl">🌶️</span>맵기 정도
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {spicinesses.map(spiciness => (
                <button
                  key={spiciness}
                  onClick={() => handleSpicynessChange(spiciness)}
                  className={`py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                    selections.spiciness === spiciness
                      ? 'bg-gradient-to-r from-orange-400 to-red-500 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-orange-400 hover:shadow-md'
                  }`}
                >
                  {spiciness}
                </button>
              ))}
            </div>
          </div>

          {/* 오늘의 기분 */}
          <div className="space-y-4 animate-slideUp">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-3xl">😌</span>오늘의 기분
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {moods.map(mood => (
                <button
                  key={mood}
                  onClick={() => handleMoodChange(mood)}
                  className={`py-3 px-4 rounded-lg font-semibold transition-all duration-300 text-sm ${
                    selections.mood === mood
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-500 hover:shadow-md'
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
