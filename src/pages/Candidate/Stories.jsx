import React from 'react';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Software Engineer, Bangalore',
    heading: 'Hired at PhonePe · 19 Days After Joining',
    text: '"My ATS score improved from 38 to 91 after using GrabJobZ’s AI resume builder. Within days, I received interview calls from companies I had been targeting for months and secured a 55% salary hike."',
    initials: 'P',
    color: 'bg-blue-400'
  },
  {
    id: 2,
    name: 'James Peterson',
    role: ' Product Manager, Hyderabad',
    heading: 'Hired at Razorpay · 23 Days After Joining',
    text: '"After struggling on other job portals for months, GrabJobZ matched me with highly relevant opportunities. The AI recommendations were incredibly accurate and led to multiple interview requests quickly."',
    initials: 'R',
    color: 'bg-cyan-500'
  },
  {
    id: 3,
    name: 'Sneha Patel',
    role: 'Data Analyst, Pune',
    heading: 'Hired at Swiggy · 31 Days After Joining',
    text: '"As a fresher, I lacked industry connections. GrabJobZ helped me compete confidently with experienced candidates through resume optimization, interview preparation, and salary guidance"',
    initials: 'S',
    color: 'bg-blue-600'
  },
  {
    id: 4,
    name: 'Amit Kumar',
    role: 'Sales Manager, Chennai',
    heading: 'Hired at Meesho · 14 Days After Joining',
    text: '"A recruiter reached out directly within days of activating my profile. The platform visibility and recruiter network are far better than traditional job portals."',
    initials: 'A',
    color: 'bg-cyan-600'
  }
];

export default function Stories() {
  return (
    <section 
      className="py-16 px-6 md:px-12 lg:px-24"
      style={{ background: 'linear-gradient(135deg, #F7F9FC 0%, #F9FAFD 12.5%, #FBFCFE 25%, #FDFDFE 37.5%, #FFFFFF 50%, #FDFDFE 62.5%, #FBFCFE 75%, #F9FAFD 87.5%, #F7F9FC 100%)' }}
    >
      <div className="max-w-7xl mx-auto"> 
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-5xl font-black text-[#042C53]">
            SUCCESS <span style={{ 
              background: 'linear-gradient(90deg, #185FA5 0%, #1867AB 7.14%, #176FB2 14.29%, #1777B8 21.43%, #167FBE 28.57%, #1588C5 35.71%, #1490CB 42.86%, #1398D2 50%, #11A1D8 57.14%, #0FA9DF 64.29%, #0DB2E5 71.43%, #0BBAEB 78.57%, #07C3F2 85.71%, #04CBF8 92.86%, #00D4FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>STORIES</span>
          </h2>
          <p className="text-lg text-gray-500 font-medium">
           Real professionals. Verified companies. Career-changing results powered by GrabJobZ.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {testimonials.map((item) => (
            <div key={item.id} className="relative group">
              {/* Card */}
              <div className="bg-white rounded-[40px] p-8 shadow-[0_25px_70px_-15px_rgba(4,44,83,0.15)] border border-gray-100 flex flex-col h-full hover:shadow-[0_50px_100px_-20px_rgba(24,95,165,0.3)] transition-all duration-700 hover:-translate-y-3 group relative">
                
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-xl" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xl text-gray-600 leading-relaxed font-bold mb-2 flex-1">
                  {item.heading}
                </p>

                <p className="text-sm text-gray-600 leading-relaxed font-sm mb-4 flex-1">
                  {item.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-2">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold"
                    style={{ background: 'linear-gradient(135deg, #185FA5 0%, #1867AB 7.14%, #176FB2 14.29%, #1777B8 21.43%, #167FBE 28.57%, #1588C5 35.71%, #1490CB 42.86%, #1398D2 50%, #11A1D8 57.14%, #0FA9DF 64.29%, #0DB2E5 71.43%, #0BBAEB 78.57%, #07C3F2 85.71%, #04CBF8 92.86%, #00D4FF 100%)' }}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#042C53]">{item.name}</h4>
                    <p className="text-gray-500 text-sm font-medium">{item.role}</p>
                  </div>
                </div>

                {/* Speech Bubble Tail - Subtle design from image */}
                <div className="absolute -bottom-2 left-14 w-8 h-8 bg-white rotate-45 border-r border-b border-gray-100 -z-10 group-hover:bg-white" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
