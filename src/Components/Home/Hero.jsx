import React from 'react';

const Hero = () => {
  return (
    <div 
      className="relative min-h-[100svh] flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url('/1.png')`, // Place 1.png in your public folder
        backgroundColor: '#f8f8f8' 
      }}
    >
      {/* Subtle overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/20"></div>
      
      {/* Main Content Container */}
      <div className="relative z-10 text-center px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl mx-auto py-8 sm:py-12 md:py-16">
        
        {/* Animated Welcome Text */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-extrabold mb-2 sm:mb-3 md:mb-4 animate-bounce">
            <span className="inline-block text-pink-600 drop-shadow-[0_2px_4px_rgba(236,72,153,0.3)] md:drop-shadow-[0_4px_8px_rgba(236,72,153,0.3)]">
              Welcome to
            </span>
          </h1>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight">
            <span className="inline-block bg-gradient-to-r from-pink-500 via-yellow-500 via-blue-500 via-green-500 to-pink-500 bg-clip-text text-transparent drop-shadow-2xl animate-pulse">
              Rainbow Kids School
            </span>
          </h2>
        </div>
        
        {/* Magical Tagline */}
        <div className="mb-6 sm:mb-8 md:mb-10 space-y-2 sm:space-y-3">
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-purple-600 drop-shadow-lg">
            ✨ Where Every Child Shines Bright! ✨
          </p>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-blue-600 drop-shadow-md">
            🌈 Learning Through Play & Imagination 🌈
          </p>
        </div>
        
        {/* Description Card */}
        <div className="mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl border-2 sm:border-4 border-yellow-300">
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-800 font-semibold leading-relaxed">
              🎨 <span className="text-pink-600">Creativity</span> • 
              📚 <span className="text-blue-600">Learning</span> • 
              🎵 <span className="text-purple-600">Music</span> • 
              🌟 <span className="text-yellow-600">Fun</span>
            </p>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-700 mt-3 sm:mt-4 font-medium">
              Building bright futures through joyful learning, 
              creative play, and endless imagination!
            </p>
          </div>
        </div>
        
        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-6 sm:mb-8 md:mb-10">
          <button className="group w-full sm:w-auto bg-gradient-to-r from-pink-500 via-pink-600 to-purple-600 text-white font-bold text-base sm:text-lg md:text-xl px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-full shadow-2xl hover:scale-105 sm:hover:scale-110 hover:shadow-pink-400/50 transition-all duration-300 transform hover:rotate-1">
            <span className="flex items-center justify-center gap-2">
              🎒 Enroll Your Child
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </button>
          
          <button className="group w-full sm:w-auto bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-white font-bold text-base sm:text-lg md:text-xl px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-full shadow-2xl hover:scale-105 sm:hover:scale-110 hover:shadow-yellow-400/50 transition-all duration-300 transform hover:-rotate-1">
            <span className="flex items-center justify-center gap-2">
              📅 Schedule a Visit
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </button>
        </div>
        
        {/* Fun Animated Icons */}
        <div className="flex justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-10 text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 sm:mb-6 md:mb-8">
          <span className="animate-bounce" style={{ animationDelay: '0s' }}>🎨</span>
          <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>📚</span>
          <span className="animate-bounce hidden sm:inline" style={{ animationDelay: '0.2s' }}>🎵</span>
          <span className="animate-bounce hidden md:inline" style={{ animationDelay: '0.3s' }}>⚽</span>
          <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>🌟</span>
        </div>
        
        {/* Age Range Badge */}
        <div className="mt-4 sm:mt-6 md:mt-8">
          <div className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold text-sm sm:text-base md:text-lg px-6 sm:px-8 py-2 sm:py-3 rounded-full shadow-xl">
            👶 Ages 2-6 Years 🎓
          </div>
        </div>
      </div>
      
      {/* Decorative Bottom Wave - Hidden on mobile for better spacing */}
      <div className="absolute bottom-0 left-0 right-0 hidden md:block">
        <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            fill="white" 
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          />
        </svg>
      </div>
      
      {/* Mobile Bottom Wave - Smaller version for mobile */}
      <div className="absolute bottom-0 left-0 right-0 md:hidden">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            fill="white" 
            d="M0,32L48,34.7C96,37,192,43,288,40C384,37,480,27,576,24C672,21,768,27,864,29.3C960,32,1056,32,1152,29.3C1248,27,1344,21,1392,18.7L1440,16L1440,60L1392,60C1344,60,1248,60,1152,60C1056,60,960,60,864,60C768,60,672,60,576,60C480,60,384,60,288,60C192,60,96,60,48,60L0,60Z"
          />
        </svg>
      </div>
    </div>
  );
};

export default Hero;