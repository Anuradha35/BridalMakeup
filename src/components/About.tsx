import { useState, useEffect } from 'react';
import { Award, Heart, Sparkles, Users } from 'lucide-react';
import { supabase, AboutContent } from '../lib/supabase';

export default function About() {
  const [content, setContent] = useState<AboutContent | null>(null);

  useEffect(() => {
    const fetchAboutContent = async () => {
      try {
        const { data } = await supabase
          .from('about_content')
          .select('*')
          .maybeSingle();
        if (data) setContent(data);
      } catch (err) {
        console.error('Error loading about content:', err);
      }
    };
    fetchAboutContent();
  }, []);

  if (!content) return null;

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-rose-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {content.title} <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">Studio</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-pink-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-rose-200 rounded-full blur-3xl opacity-30"></div>
            <img
              src={content.about_image_url}
              alt="Makeup Artist"
              className="relative rounded-2xl shadow-2xl w-full object-cover"
            />
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-6 text-gray-800">
              Creating Beauty, One Face at a Time
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              {content.description}
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              My approach combines technical expertise with an artistic eye, using only premium products to deliver flawless, long-lasting results. Every client receives personalized attention and a customized look tailored to their unique features and preferences.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="bg-rose-100 p-3 rounded-lg">
                  <Award className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Certified Expert</h4>
                  <p className="text-sm text-gray-600">{content.certifications.split(',')[0]}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-rose-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{content.clients_served}+ Clients</h4>
                  <p className="text-sm text-gray-600">Happy & Satisfied</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-rose-100 p-3 rounded-lg">
                  <Sparkles className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{content.experience_years}+ Years</h4>
                  <p className="text-sm text-gray-600">Professional Experience</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-rose-100 p-3 rounded-lg">
                  <Heart className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Passion Driven</h4>
                  <p className="text-sm text-gray-600">Love for Beauty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
