interface RecentMenusProps {
  menus: string[];
}

export default function RecentMenus({ menus }: RecentMenusProps) {
  if (menus.length === 0) {
    return null;
  }

  return (
    <section className="py-16 px-4 bg-white/50 backdrop-blur-sm">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          최근 추천 메뉴 🌟
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {menus.map((menu, index) => (
            <div
              key={index}
              className="animate-slideUp bg-gradient-to-br from-white to-orange-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-primary"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-semibold text-gray-800">{menu}</span>
                {index === 0 && <span className="text-2xl">👑</span>}
              </div>
              <p className="text-sm text-gray-500">
                {index === 0 ? '가장 최근' : `${index}번 전`}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
