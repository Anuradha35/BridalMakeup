import { Award, Heart, Sparkles, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-rose-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-pink-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-rose-200 rounded-full blur-3xl opacity-30"></div>
            <img
              src="https://images.pexels.com/photos/3373721/pexels-photo-3373721.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Makeup Artist"
              className="relative rounded-2xl shadow-2xl w-full object-cover"
            />
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-6 text-gray-800">
              Creating Beauty, One Face at a Time
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              With over 10 years of experience in the beauty industry, I specialize in creating stunning looks that enhance your natural beauty. Whether it's your wedding day, a special event, or a photoshoot, I ensure you look and feel your absolute best.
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
                  <p className="text-sm text-gray-600">Professional Training</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-rose-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">500+ Clients</h4>
                  <p className="text-sm text-gray-600">Happy & Satisfied</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-rose-100 p-3 rounded-lg">
                  <Sparkles className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Premium Products</h4>
                  <p className="text-sm text-gray-600">Top Quality Brands</p>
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
