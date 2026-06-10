import { useState, useRef } from 'react';
import Hero from './components/Hero';
import SelectionSection from './components/SelectionSection';
import RecommendationCard from './components/RecommendationCard';
import RandomMenu from './components/RandomMenu';
import RecentMenus from './components/RecentMenus';
import Footer from './components/Footer';
import { Selections, Recommendation } from './types';
import { getRecommendation, getRandomMenu } from './utils/recommend';

export default function App() {
  const [selections, setSelections] = useState<Selections>({
    category: null,
    situation: null,
    spiciness: null,
    mood: null,
  });

  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [recentMenus, setRecentMenus] = useState<string[]>([]);
  const recommendationRef = useRef<HTMLDivElement>(null);

  const handleGetStarted = () => {
    recommendationRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGetRecommendation = async () => {
    setIsLoading(true);
    // Simulate loading animation
    await new Promise(resolve => setTimeout(resolve, 600));

    const newRec = getRecommendation(selections, recentMenus);
    setRecommendation(newRec);
    setRecentMenus(prev => [newRec.menu, ...prev.slice(0, 2)]);
    setIsLoading(false);

    // Scroll to result
    setTimeout(() => {
      const resultSection = document.querySelector('[data-result]');
      resultSection?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleGetRandom = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 600));

    const newRec = getRandomMenu(recentMenus);
    setRecommendation(newRec);
    setRecentMenus(prev => [newRec.menu, ...prev.slice(0, 2)]);
    setIsLoading(false);

    setTimeout(() => {
      const resultSection = document.querySelector('[data-result]');
      resultSection?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-white">
      <Hero onGetStarted={handleGetStarted} />

      <div ref={recommendationRef} />

      <SelectionSection
        selections={selections}
        onSelectionsChange={setSelections}
      />

      <div data-result>
        <RecommendationCard
          recommendation={recommendation}
          isLoading={isLoading}
          onGetRecommendation={handleGetRecommendation}
        />
      </div>

      <RandomMenu onGetRandom={handleGetRandom} isLoading={isLoading} />

      <RecentMenus menus={recentMenus} />

      <Footer />
    </div>
  );
}
