export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">오늘 뭐 먹지?</h3>
            <p className="text-gray-400">
              당신의 기분과 상황에 맞는 최고의 메뉴를 추천해주는 웹사이트
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">특징</h4>
            <ul className="space-y-2 text-gray-400">
              <li>✨ AI 기반 맞춤형 추천</li>
              <li>🎲 랜덤 메뉴 추천</li>
              <li>💾 최근 추천 메뉴 저장</li>
              <li>📱 모바일 반응형</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">메뉴 카테고리</h4>
            <div className="grid grid-cols-2 gap-2 text-gray-400 text-sm">
              <p>🇰🇷 한식</p>
              <p>🇯🇵 일식</p>
              <p>🇨🇳 중식</p>
              <p>🇮🇹 양식</p>
              <p>🍜 분식</p>
              <p>🌙 야식</p>
              <p>🍰 디저트</p>
              <p>☕ 카페</p>
              <p>🌶️ 이색요리</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>
            Made with <span className="text-primary">❤️</span> by Claude Code
          </p>
          <p className="text-sm mt-2">© 2024 오늘 뭐 먹지? All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
