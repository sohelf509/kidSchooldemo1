import React, { useState } from 'react';
import { User, Mail, Phone, Calendar, MapPin, Users, Baby, FileText, Send } from 'lucide-react';

const Admission = () => {
  const [formData, setFormData] = useState({
    childName: '',
    dateOfBirth: '',
    gender: '',
    parentName: '',
    email: '',
    phone: '',
    address: '',
    programme: '',
    previousSchool: '',
    medicalInfo: '',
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
    // Add your form submission logic here
    alert('Thank you for your interest! We will contact you soon.');
  };

  const programmes = [
    'PlayGroup (2-3 Years)',
    'Nursery (3-4 Years)',
    'Junior KG (4-5 Years)',
    'Senior KG (5-6 Years)'
  ];

  return (
    <section 
      className="relative min-h-screen py-8 sm:py-12 md:py-16 lg:py-20 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url('/4.png')`,
        backgroundColor: '#fce7f3'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/80"></div>

      {/* Decorative paint splashes matching the image */}
      <div className="absolute top-5 right-5 w-20 h-20 sm:w-32 sm:h-32 bg-pink-300 rounded-full blur-2xl opacity-40"></div>
      <div className="absolute top-20 right-40 w-16 h-16 sm:w-24 sm:h-24 bg-pink-400 rounded-full blur-xl opacity-30"></div>
      <div className="absolute bottom-10 left-5 w-24 h-24 sm:w-40 sm:h-40 bg-pink-300 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute top-40 left-10 w-16 h-16 sm:w-28 sm:h-28 bg-pink-400 rounded-full blur-2xl opacity-30"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Admission Enquiry
            </span>
          </h1>
          <div className="w-20 md:w-24 h-1 md:h-1.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mb-4 md:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl leading-relaxed">
            Start your child's learning journey with us. Fill out the form below and our team will get in touch with you shortly.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* Left Column - Info Cards */}
          <div className="space-y-4 md:space-y-6">
            
            {/* Admission Process Card */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-xl border border-pink-100">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-pink-600" />
                Admission Process
              </h3>
              <ul className="space-y-3 text-sm md:text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">1.</span>
                  <span>Submit enquiry form</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">2.</span>
                  <span>Schedule school visit</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">3.</span>
                  <span>Meet with our team</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">4.</span>
                  <span>Complete registration</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">5.</span>
                  <span>Welcome to our family!</span>
                </li>
              </ul>
            </div>

            {/* Contact Info Card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-xl border border-gray-100">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Need Help?
              </h3>
              <div className="space-y-3 text-sm md:text-base text-gray-700">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-pink-600" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-pink-600" />
                  <span>admissions@school.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-pink-600 mt-0.5" />
                  <span>123 Learning Street, Education City</span>
                </div>
              </div>
            </div>

            {/* Quick Info Card */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-xl text-white">
              <h3 className="text-xl md:text-2xl font-bold mb-3">
                Admissions Open!
              </h3>
              <p className="text-sm md:text-base opacity-90">
                Limited seats available for Academic Year 2025-26. Early bird discount applicable for registrations before December 31st.
              </p>
            </div>

          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 shadow-2xl border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                
                {/* Child Information */}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Baby className="w-6 h-6 text-pink-600" />
                    Child Information
                  </h3>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Child's Full Name *
                      </label>
                      <input
                        type="text"
                        name="childName"
                        value={formData.childName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base"
                        placeholder="Enter child's name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Date of Birth *
                      </label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Gender *
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base"
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Programme *
                      </label>
                      <select
                        name="programme"
                        value={formData.programme}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base"
                      >
                        <option value="">Select programme</option>
                        {programmes.map((prog, index) => (
                          <option key={index} value={prog}>{prog}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Parent/Guardian Information */}
                <div className="border-t border-gray-200 pt-5 md:pt-6">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Users className="w-6 h-6 text-pink-600" />
                    Parent/Guardian Information
                  </h3>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Parent/Guardian Name *
                      </label>
                      <input
                        type="text"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Previous School (if any)
                      </label>
                      <input
                        type="text"
                        name="previousSchool"
                        value={formData.previousSchool}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base"
                        placeholder="Previous school name"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Address *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      rows="2"
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base resize-none"
                      placeholder="Enter your complete address"
                    ></textarea>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="border-t border-gray-200 pt-5 md:pt-6">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                    Additional Information
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Medical Information (Allergies, Special Needs, etc.)
                      </label>
                      <textarea
                        name="medicalInfo"
                        value={formData.medicalInfo}
                        onChange={handleChange}
                        rows="2"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base resize-none"
                        placeholder="Please mention any medical conditions or allergies"
                      ></textarea>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Message or Questions
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="3"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base resize-none"
                        placeholder="Any questions or special requests?"
                      ></textarea>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold text-base md:text-lg px-8 py-4 rounded-full hover:from-pink-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Submit Enquiry
                  </button>
                  <p className="text-xs md:text-sm text-gray-500 text-center mt-3">
                    By submitting this form, you agree to our terms and privacy policy
                  </p>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            fill="#ec4899" 
            fillOpacity="0.1"
            d="M0,50L48,55C96,60,192,70,288,65C384,60,480,40,576,35C672,30,768,40,864,45C960,50,1056,50,1152,45C1248,40,1344,30,1392,25L1440,20L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default Admission;