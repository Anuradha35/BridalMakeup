import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { supabase, HeroContent } from '../lib/supabase';

export default function Hero() {
  const [content, setContent] = useState<HeroContent | null>(null);

  useEffect(() => {
    const fetchHeroContent = async () => {
      try {
        const { data } = await supabase
          .from('hero_content')
          .select('*')
          .maybeSingle();
        if (data) setContent(data);
      } catch (err) {
        console.error('Error loading hero content:', err);
      }
    };
    fetchHeroContent();
  }, []);

  if (!content) return null;

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${content.hero_image_url})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-white">
        <div className="max-w-3xl animate-fade-in">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6 text-rose-400" />
            <span className="text-rose-400 font-semibold tracking-wider uppercase text-sm">
              Professional Makeup Artist
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            {content.title}
            <span className="block bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent">
              {content.subtitle}
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            {content.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              {content.cta_button_text}
            </button>
            <button
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300"
            >
              View Portfolio
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
}
