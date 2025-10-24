import React from 'react';
import { Heart, Star, Users, Award, BookOpen, Sparkles } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Nurturing Environment",
      description: "We create a loving, safe space where every child feels valued and encouraged to explore."
    },
    {
      icon: Star,
      title: "Excellence in Education",
      description: "Our curriculum follows NEP guidelines, blending play-based learning with structured activities."
    },
    {
      icon: Users,
      title: "Experienced Teachers",
      description: "Our trained educators are passionate about early childhood development and care."
    },
    {
      icon: Award,
      title: "Holistic Development",
      description: "We focus on cognitive, social, emotional, and physical growth of each child."
    }
  ];

  const values = [
    { icon: BookOpen, text: "Learn Through Play" },
    { icon: Heart, text: "Love & Care" },
    { icon: Sparkles, text: "Creative Expression" },
    { icon: Users, text: "Social Skills" }
  ];

  return (
    <section 
      className="relative min-h-screen py-8 sm:py-12 md:py-16 lg:py-20 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url('/5.png')`,
        backgroundColor: '#f8fafc'
      }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-white/85"></div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-24 h-24 sm:w-32 sm:h-32 bg-blue-400 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 sm:w-40 sm:h-40 bg-pink-400 rounded-full blur-3xl opacity-20"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Header Section */}
        <div className="mb-12 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              About Us
            </span>
          </h1>
          <div className="w-20 md:w-24 h-1 md:h-1.5 bg-gradient-to-r from-blue-500 to-pink-500 rounded-full mb-4 md:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl leading-relaxed">
            Where Little Minds Blossom and Dreams Take Flight
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start mb-12 md:mb-16">
          
          {/* Left Column - Story */}
          <div className="space-y-6 md:space-y-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2 md:gap-3">
                <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-purple-600" />
                Our Story
              </h2>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3 md:mb-4">
                Welcome to our preschool, where every child's journey begins with wonder and joy. We believe that early childhood is a magical time of discovery, and we're dedicated to nurturing that natural curiosity in a warm, supportive environment.
              </p>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3 md:mb-4">
                Founded with a vision to provide quality early childhood education, we combine the best of traditional values with modern teaching methodologies. Our approach is child-centric, focusing on individual strengths and fostering a love for learning that lasts a lifetime.
              </p>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                As part of the Zee Learn network, we bring world-class educational standards to your community, ensuring your child receives the best possible start in their educational journey.
              </p>
            </div>
          </div>

          {/* Right Column - Mission & Vision */}
          <div className="space-y-6 md:space-y-8">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-blue-100">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4 flex items-center gap-2">
                <Star className="w-6 h-6 md:w-7 md:h-7 text-blue-600" />
                Our Mission
              </h3>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                To create a nurturing, stimulating environment where children develop confidence, creativity, and a genuine love for learning. We strive to lay a strong foundation for lifelong success through play-based learning and holistic development.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-pink-100">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 md:w-7 md:h-7 text-pink-600" />
                Our Vision
              </h3>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                To be recognized as a center of excellence in early childhood education, where every child is empowered to reach their full potential and become compassionate, confident, and capable individuals.
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Why Choose Us
            </span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white/90 backdrop-blur-sm rounded-xl md:rounded-2xl p-5 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 md:hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl md:rounded-2xl flex items-center justify-center mb-3 md:mb-4 shadow-lg">
                  <feature.icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 md:mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl md:rounded-3xl p-6 md:p-10 lg:p-12 shadow-2xl mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 md:mb-8">
            Our Core Values
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white/20 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 text-center hover:bg-white/30 transition-all duration-300"
              >
                <value.icon className="w-10 h-10 md:w-12 md:h-12 text-white mx-auto mb-2 md:mb-3" />
                <p className="text-white font-semibold text-xs md:text-base">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 md:mt-16">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4 md:mb-6">
            Ready to Begin Your Child's Learning Journey?
          </h3>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-base md:text-lg px-8 md:px-10 py-3 md:py-4 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl">
              Schedule a Visit
            </button>
            <button className="bg-white text-purple-600 font-bold text-base md:text-lg px-8 md:px-10 py-3 md:py-4 rounded-full hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-xl border-2 border-purple-600">
              Contact Us
            </button>
          </div>
        </div>

      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            fill="#8b5cf6" 
            fillOpacity="0.1"
            d="M0,50L48,55C96,60,192,70,288,65C384,60,480,40,576,35C672,30,768,40,864,45C960,50,1056,50,1152,45C1248,40,1344,30,1392,25L1440,20L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default About;