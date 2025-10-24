import React from 'react';

const VisionMission = () => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat py-12 sm:py-16 md:py-20"
      style={{ 
        backgroundImage: `url('/2.png')`,
        backgroundColor: '#f8f8f8'
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
      
      {/* Decorative yellow paint strokes */}
      <div className="absolute top-10 right-10 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 opacity-20">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path d="M20,50 Q60,20 100,50 T180,50" stroke="#FCD34D" strokeWidth="15" fill="none" strokeLinecap="round"/>
          <circle cx="150" cy="120" r="30" fill="#FCD34D" opacity="0.5"/>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <div className="space-y-6 sm:space-y-8 md:space-y-10">
            
            {/* Section Header */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">
                <span className="bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                  Our Vision & Mission
                </span>
              </h2>
              <div className="w-24 sm:w-32 md:w-40 h-1.5 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-full"></div>
            </div>

            {/* Vision Card */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-l-8 border-yellow-400 transform hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-3xl sm:text-4xl">👁️</span>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-600 mb-2">
                    Our Vision
                  </h3>
                  <div className="w-16 h-1 bg-yellow-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-gray-800 text-base sm:text-lg md:text-xl leading-relaxed font-medium">
                To create a nurturing environment where every child discovers their unique potential through 
                <span className="text-yellow-600 font-bold"> creative exploration</span>, 
                <span className="text-pink-600 font-bold"> joyful learning</span>, and 
                <span className="text-purple-600 font-bold"> meaningful play</span>. 
                We envision a world where children grow into confident, compassionate, and curious individuals.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-l-8 border-pink-400 transform hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-3xl sm:text-4xl">🎯</span>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-pink-600 mb-2">
                    Our Mission
                  </h3>
                  <div className="w-16 h-1 bg-pink-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-gray-800 text-base sm:text-lg md:text-xl leading-relaxed font-medium mb-4">
                To provide a safe, inclusive, and stimulating learning environment where children can:
              </p>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-xl sm:text-2xl flex-shrink-0">🎨</span>
                  <span className="text-gray-700 text-sm sm:text-base md:text-lg font-medium">Express their creativity through art, music, and imaginative play</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xl sm:text-2xl flex-shrink-0">📚</span>
                  <span className="text-gray-700 text-sm sm:text-base md:text-lg font-medium">Build strong foundations in literacy, numeracy, and critical thinking</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xl sm:text-2xl flex-shrink-0">🤝</span>
                  <span className="text-gray-700 text-sm sm:text-base md:text-lg font-medium">Develop social-emotional skills and build lasting friendships</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xl sm:text-2xl flex-shrink-0">🌟</span>
                  <span className="text-gray-700 text-sm sm:text-base md:text-lg font-medium">Celebrate diversity and foster a love for lifelong learning</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Side - Image is now background, this space can show stats */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl text-center transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl font-bold text-yellow-600 mb-2">10+</div>
                <div className="text-base text-gray-600 font-semibold">Years of Excellence</div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl text-center transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl font-bold text-pink-600 mb-2">500+</div>
                <div className="text-base text-gray-600 font-semibold">Happy Children</div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl text-center transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl font-bold text-purple-600 mb-2">50+</div>
                <div className="text-base text-gray-600 font-semibold">Dedicated Teachers</div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl text-center transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl font-bold text-blue-600 mb-2">100%</div>
                <div className="text-base text-gray-600 font-semibold">Parent Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stats - Below content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:hidden gap-4 sm:gap-6 mt-10 sm:mt-12">
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-xl text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-3xl sm:text-4xl font-bold text-yellow-600 mb-2">10+</div>
            <div className="text-xs sm:text-sm text-gray-600 font-semibold">Years of Excellence</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-xl text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-3xl sm:text-4xl font-bold text-pink-600 mb-2">500+</div>
            <div className="text-xs sm:text-sm text-gray-600 font-semibold">Happy Children</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-xl text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-3xl sm:text-4xl font-bold text-purple-600 mb-2">50+</div>
            <div className="text-xs sm:text-sm text-gray-600 font-semibold">Dedicated Teachers</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-xl text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-xs sm:text-sm text-gray-600 font-semibold">Parent Satisfaction</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VisionMission;