interface RandomMenuProps {
  onGetRandom: () => void;
  isLoading: boolean;
}

export default function RandomMenu({ onGetRandom, isLoading }: RandomMenuProps) {
  return (
    <section className="py-16 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          선택 없이 바로 추천받기
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          뭐가 좋을지 모르겠다면 아무거나 추천받아보세요!
        </p>
        <button
          onClick={onGetRandom}
          disabled={isLoading}
          className="px-8 py-4 bg-gradient-to-r from-secondary to-teal-400 text-white font-bold rounded-full text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              추천 중...
            </span>
          ) : (
            '아무거나 추천해줘 🎲'
          )}
        </button>
      </div>
    </section>
  );
}
