import React from 'react';
import { Users, Blocks, GraduationCap, School } from 'lucide-react';

const Programmes = () => {
  const programmes = [
    {
      id: 1,
      icon: Users,
      title: "PlayGroup",
      description: "Children in this age group as identified as Toddlers. Children are born curious. They begin to explore the world around them through sensory experiences.",
      ageGroup: "2 - 3 Years",
      duration: "3 Hours/Day",
      color: "from-pink-400 to-pink-600",
      bgColor: "bg-pink-50",
      iconBg: "bg-purple-600",
      image: "/playgroup.jpg"
    },
    {
      id: 2,
      icon: Blocks,
      title: "Nursery",
      description: "The child is now identified as a Pre-schooler. (Mandatory level 1 of Foundational Stage as per NEP). Focus on building language, cognitive and social skills.",
      ageGroup: "3 - 4 Years",
      duration: "3 Hours/Day",
      color: "from-yellow-400 to-yellow-600",
      bgColor: "bg-yellow-50",
      iconBg: "bg-purple-600",
      image: "/nursery.jpg"
    },
    {
      id: 3,
      icon: GraduationCap,
      title: "Junior KG. / Senior KG.",
      description: "This is level 2 and 3 of Foundational Stage 1 - Mandatory as per NEP. Preparing children for primary school with structured learning and activities.",
      ageGroup1: "4 - 5 Years",
      ageGroup2: "5 - 6 Years",
      duration: "4 Hours/Day",
      color: "from-blue-400 to-blue-600",
      bgColor: "bg-blue-50",
      iconBg: "bg-purple-600",
      image: "/kindergarten.jpg"
    },
    {
      id: 4,
      icon: School,
      title: "Teacher Training Programme",
      description: "Zee Learn Preschool Teacher Training Programme has set unrivalled standards in the CDE (Child Development & Education) space as a leader in ECCE (Early Childhood Care & Education).",
      ageGroup: "Professional Training",
      duration: "Flexible",
      color: "from-green-400 to-green-600",
      bgColor: "bg-green-50",
      iconBg: "bg-purple-600",
      image: "/teacher-training.jpg"
    }
  ];

  return (
    <section 
      className="relative min-h-screen py-8 sm:py-12 md:py-16 lg:py-20 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url('/3.png')`,
        backgroundColor: '#f3f4f6'
      }}
    >
      {/* Overlay for better content visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/40 to-white/50"></div>

      {/* Decorative paint strokes - using actual green paint effect from image */}
      <div className="absolute top-0 right-0 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 opacity-20 pointer-events-none">
        <div className="w-full h-full bg-green-400 rounded-full blur-3xl"></div>
      </div>
      <div className="absolute bottom-0 left-0 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 opacity-20 pointer-events-none">
        <div className="w-full h-full bg-green-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 sm:mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Our Programmes
            </span>
          </h2>
          <div className="w-20 sm:w-24 md:w-32 h-1 sm:h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full mb-3 sm:mb-4"></div>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Age-appropriate learning programmes designed to nurture every child's potential
          </p>
        </div>

        {/* Programme Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
          {programmes.map((programme) => (
            <div 
              key={programme.id}
              className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 sm:hover:-translate-y-2"
            >
              {/* Image Section */}
              <div className="relative h-40 sm:h-48 md:h-56 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${programme.color} opacity-20`}></div>
                {/* Placeholder for actual images */}
                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <img src={programme.image} alt={programme.title} className="object-cover w-full h-full" />
                </div>
                
                {/* Scalloped Edge */}
                <div className="absolute bottom-0 left-0 right-0">
                  <svg viewBox="0 0 1200 60" className="w-full h-6 sm:h-8 md:h-10" preserveAspectRatio="none">
                    <path 
                      d="M0,30 Q30,0 60,30 T120,30 T180,30 T240,30 T300,30 T360,30 T420,30 T480,30 T540,30 T600,30 T660,30 T720,30 T780,30 T840,30 T900,30 T960,30 T1020,30 T1080,30 T1140,30 T1200,30 L1200,60 L0,60 Z" 
                      fill="white"
                    />
                  </svg>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-4 sm:p-6 md:p-8">
                {/* Icon */}
                <div className="flex justify-center mb-3 sm:mb-4 md:mb-6">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 ${programme.iconBg} rounded-full flex items-center justify-center shadow-lg border-3 sm:border-4 border-white -mt-10 sm:-mt-12 md:-mt-14 group-hover:scale-110 transition-transform`}>
                    <programme.icon className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 text-center mb-2 sm:mb-3 md:mb-4 leading-tight">
                  {programme.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-gray-600 text-center leading-relaxed mb-3 sm:mb-4 md:mb-6 line-clamp-3 sm:line-clamp-4">
                  {programme.description}
                </p>

                {/* Read More Button */}
                <div className="text-center mb-3 sm:mb-4 md:mb-6">
                  <button className="text-purple-600 hover:text-purple-700 font-semibold text-xs sm:text-sm md:text-base transition-colors hover:underline">
                    Read More →
                  </button>
                </div>

                {/* Age Group and Duration */}
                <div className="space-y-2 border-t border-gray-200 pt-3 sm:pt-4">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <p className="text-[10px] sm:text-xs text-gray-500 mb-1">Admission Age Group</p>
                      <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-800">
                        {programme.ageGroup || programme.ageGroup1}
                      </p>
                      {programme.ageGroup2 && (
                        <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-800">
                          {programme.ageGroup2}
                        </p>
                      )}
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-[10px] sm:text-xs text-gray-500 mb-1">Duration</p>
                      <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-800">
                        {programme.duration}
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] sm:text-xs text-gray-400 text-center italic pt-1">
                    (based on respective State regulations)
                  </p>
                </div>
              </div>

              {/* Decorative corner accent */}
              <div className={`absolute top-0 right-0 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${programme.color} opacity-20 rounded-bl-full`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8 sm:mt-12 md:mt-16">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm sm:text-base md:text-lg px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl">
            View All Programmes
          </button>
        </div>

      </div>

      {/* Bottom decorative wave - matching the purple theme */}
      <div className="absolute bottom-0 left-0 right-0 hidden md:block">
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            fill="#7c3aed" 
            fillOpacity="0.1"
            d="M0,50L48,55C96,60,192,70,288,65C384,60,480,40,576,35C672,30,768,40,864,45C960,50,1056,50,1152,45C1248,40,1344,30,1392,25L1440,20L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"
          />
        </svg>
      </div>

      {/* Mobile bottom wave - smaller */}
      <div className="absolute bottom-0 left-0 right-0 md:hidden">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            fill="#7c3aed" 
            fillOpacity="0.1"
            d="M0,30L48,33C96,36,192,42,288,39C384,36,480,24,576,21C672,18,768,24,864,27C960,30,1056,30,1152,27C1248,24,1344,18,1392,15L1440,12L1440,60L1392,60C1344,60,1248,60,1152,60C1056,60,960,60,864,60C768,60,672,60,576,60C480,60,384,60,288,60C192,60,96,60,48,60L0,60Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default Programmes;