interface HeroProps {
  onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 py-20 text-center">
      <div className="animate-slideUp">
        <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 bg-clip-text mb-6">
          오늘 뭐 먹지?
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          기분, 상황, 취향을 고르면<br />
          오늘의 메뉴를 추천해드려요
        </p>
        <button
          onClick={onGetStarted}
          className="px-8 py-4 bg-gradient-to-r from-primary to-pink-500 text-white font-bold rounded-full text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 active:scale-95"
        >
          메뉴 추천받기 🍽️
        </button>
      </div>

      <div className="mt-20 animate-pulse">
        <div className="text-6xl animate-bounce">👇</div>
      </div>
    </section>
  );
}
