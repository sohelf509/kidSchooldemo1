import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, User } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 98765 43210', '+91 98765 43211'],
      color: 'text-green-600'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@school.com', 'admissions@school.com'],
      color: 'text-green-600'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: ['123 Learning Street', 'Education City, State - 123456'],
      color: 'text-green-600'
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Monday - Friday: 8:00 AM - 5:00 PM', 'Saturday: 9:00 AM - 1:00 PM'],
      color: 'text-green-600'
    }
  ];

  return (
    <section 
      className="relative min-h-screen py-8 sm:py-12 md:py-16 lg:py-20 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url('/7.png')`,
        backgroundColor: '#e8f5e9'
      }}
    >
      {/* Lighter overlay to show more of the green background */}
      <div className="absolute inset-0 bg-white/50"></div>

      {/* Decorative paint splashes matching the green theme */}
      <div className="absolute top-5 right-5 w-20 h-20 sm:w-32 sm:h-32 bg-green-300 rounded-full blur-2xl opacity-40"></div>
      <div className="absolute top-20 right-40 w-16 h-16 sm:w-24 sm:h-24 bg-lime-400 rounded-full blur-xl opacity-30"></div>
      <div className="absolute bottom-10 left-5 w-24 h-24 sm:w-40 sm:h-40 bg-green-300 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute top-40 left-10 w-16 h-16 sm:w-28 sm:h-28 bg-lime-400 rounded-full blur-2xl opacity-30"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-green-600 via-lime-600 to-green-600 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h1>
          <div className="w-20 md:w-24 h-1 md:h-1.5 bg-gradient-to-r from-green-500 to-lime-500 rounded-full mb-4 md:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl leading-relaxed">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 md:gap-8">
          
          {/* Left Column - Contact Info Cards */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-green-100">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
                Contact Information
              </h3>
              <div className="space-y-5">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-lime-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1 text-sm md:text-base">
                        {info.title}
                      </h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-600 text-xs md:text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links or Map Placeholder */}
            <div className="bg-gradient-to-br from-green-50 to-lime-50 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-green-100">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Visit Our School
              </h3>
              <div className="bg-green-200 rounded-xl h-48 flex items-center justify-center mb-4">
                <MapPin className="w-16 h-16 text-green-600 opacity-50" />
              </div>
              <p className="text-sm md:text-base text-gray-700">
                Schedule a visit to see our facilities and meet our team. We'd love to show you around!
              </p>
            </div>

          </div>

          {/* Right Column - Contact Form (In Green Part) */}
          <div className="lg:col-span-3">
            {/* This container will be positioned to overlay the green section */}
            <div className="bg-gradient-to-br from-green-100/95 to-lime-100/95 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 shadow-2xl border-2 border-green-200">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="w-8 h-8 text-green-600" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                  Send us a Message
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-600" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-green-200 bg-white/80 focus:border-green-500 focus:bg-white focus:outline-none transition-all text-sm md:text-base"
                      placeholder="Enter your name"
                    />
                  </div>
                </div>

                {/* Email and Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-600" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-green-200 bg-white/80 focus:border-green-500 focus:bg-white focus:outline-none transition-all text-sm md:text-base"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-600" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-green-200 bg-white/80 focus:border-green-500 focus:bg-white focus:outline-none transition-all text-sm md:text-base"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-green-200 bg-white/80 focus:border-green-500 focus:bg-white focus:outline-none transition-all text-sm md:text-base"
                  >
                    <option value="">Select a subject</option>
                    <option value="admission">Admission Enquiry</option>
                    <option value="general">General Inquiry</option>
                    <option value="feedback">Feedback</option>
                    <option value="complaint">Complaint</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 rounded-xl border-2 border-green-200 bg-white/80 focus:border-green-500 focus:bg-white focus:outline-none transition-all text-sm md:text-base resize-none"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-lime-600 text-white font-bold text-base md:text-lg px-8 py-4 rounded-full hover:from-green-700 hover:to-lime-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                  <p className="text-xs md:text-sm text-gray-600 text-center mt-3">
                    We'll get back to you within 24 hours
                  </p>
                </div>

              </form>
            </div>
          </div>

        </div>

        {/* Quick Action Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-12">
          
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 md:p-6 shadow-lg border border-green-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-lime-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">
              Call Us Now
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Speak directly with our team for immediate assistance
            </p>
            <button className="text-green-600 font-semibold text-sm hover:text-green-700 transition-colors">
              +91 98765 43210 →
            </button>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 md:p-6 shadow-lg border border-green-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-lime-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">
              Email Us
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Send us an email anytime, we respond within 24 hours
            </p>
            <button className="text-green-600 font-semibold text-sm hover:text-green-700 transition-colors">
              info@school.com →
            </button>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 md:p-6 shadow-lg border border-green-100 hover:shadow-xl transition-shadow sm:col-span-2 lg:col-span-1">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-lime-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <MapPin className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">
              Visit Us
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Schedule a tour of our facilities and meet our staff
            </p>
            <button className="text-green-600 font-semibold text-sm hover:text-green-700 transition-colors">
              Schedule Visit →
            </button>
          </div>

        </div>

      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            fill="#16a34a" 
            fillOpacity="0.1"
            d="M0,50L48,55C96,60,192,70,288,65C384,60,480,40,576,35C672,30,768,40,864,45C960,50,1056,50,1152,45C1248,40,1344,30,1392,25L1440,20L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default Contact;