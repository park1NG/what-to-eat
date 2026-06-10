import { Recommendation } from '../types';

interface RecommendationCardProps {
  recommendation: Recommendation | null;
  isLoading: boolean;
  onGetRecommendation: () => void;
}

const categoryEmoji: Record<string, string> = {
  '한식': '🇰🇷',
  '일식': '🇯🇵',
  '중식': '🇨🇳',
  '양식': '🇮🇹',
  '분식': '🍜',
  '야식': '🌙',
  '디저트': '🍰',
  '카페': '☕',
  '이색요리': '🌶️',
};

export default function RecommendationCard({
  recommendation,
  isLoading,
  onGetRecommendation,
}: RecommendationCardProps) {
  return (
    <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          오늘의 추천 메뉴
        </h2>

        {recommendation ? (
          <div className="animate-slideUp">
            <div className="bg-gradient-to-br from-white via-orange-50 to-pink-50 rounded-2xl shadow-2xl p-8 md:p-12 border-2 border-transparent hover:border-primary transition-colors duration-300">
              {/* 메뉴 이름 */}
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">
                  {categoryEmoji[recommendation.category] || '🍽️'}
                </div>
                <h3 className="text-5xl md:text-6xl font-bold text-transparent bg-gradient-to-r from-primary to-orange-500 bg-clip-text mb-2">
                  {recommendation.menu}
                </h3>
                <p className="text-xl text-gray-600">{recommendation.category}</p>
              </div>

              {/* 추천 이유 */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-gray-600 text-center text-lg leading-relaxed">
                    ✨ {recommendation.reason}
                  </p>
                </div>

                {/* 만족도 */}
                <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl p-6">
                  <p className="text-center text-sm text-gray-600 mb-3 font-semibold">
                    예상 만족도
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <div className="flex-1 bg-gray-300 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full transition-all duration-500"
                        style={{ width: `${recommendation.satisfaction}%` }}
                      />
                    </div>
                    <p className="text-3xl font-bold text-primary min-w-fit">
                      {recommendation.satisfaction}점
                    </p>
                  </div>
                </div>

                {/* 사이드 메뉴 */}
                <div className="bg-blue-50 rounded-xl p-6">
                  <p className="text-sm text-gray-600 font-semibold mb-2">
                    잘 어울리는 사이드 메뉴
                  </p>
                  <p className="text-xl text-gray-800 font-semibold">
                    {recommendation.side}
                  </p>
                </div>

                {/* 코멘트 */}
                <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6">
                  <p className="text-center text-gray-700 text-lg italic font-medium">
                    💬 "{recommendation.comment}"
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={onGetRecommendation}
              className="w-full mt-8 px-6 py-4 bg-gradient-to-r from-primary to-pink-500 text-white font-bold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 active:scale-95 text-lg"
            >
              다른 메뉴 추천받기 🔄
            </button>
          </div>
        ) : (
          <div className="text-center space-y-6">
            <p className="text-xl text-gray-600">
              위에서 당신의 취향을 선택한 후
            </p>
            <button
              onClick={onGetRecommendation}
              disabled={isLoading}
              className="px-8 py-4 bg-gradient-to-r from-primary to-pink-500 text-white font-bold rounded-full text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  추천 중...
                </span>
              ) : (
                '추천받기 🍽️'
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
