import { FaRobot, FaBrain, FaCogs, FaCheckCircle, FaChartPie, FaLink, FaGlobe, FaEnvelope } from "react-icons/fa";

export default function Recruiter() {
  return (
    <section className="relative bg-white py-6 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-2 items-stretch">
          <div className="relative mx-auto w-full max-w-2xl lg:mx-0 flex flex-col h-full order-2 lg:order-1 lg:pt-10">
            <div className="absolute -left-6 -bottom-6 h-48 w-48 rounded-[48px] bg-sky-600/5 -z-10" />
            <div className="absolute -right-6 -top-6 h-48 w-48 rounded-[48px] bg-blue-600/5 -z-10" />
            <div className="overflow-hidden rounded-[40px] bg-slate-100 shadow-[0_40px_80px_rgba(15,23,42,0.1)] flex-1 h-full min-h-[600px]">
              <img
                src="/About/Recruiter.jpg"
                alt="Recruiting team working together"
                className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          <div className="space-y-6 flex flex-col justify-center order-1 lg:order-2">
            <span className="inline-flex rounded-full bg-[#0080FF1A] px-4 py-2 text-sm font-semibold text-[#0080FF] w-fit mt-8 lg:mt-0">
              FOR RECRUITERS
            </span>
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-4xl -mt-2">
                Tools to Hire 10X Faster
              </h2>
              <p className="mt-2 text-sm font-inter font-semibold text-slate-600">GrabJobZ helps recruiters reduce sourcing time, improve hiring quality, and automate recruitment workflows using advanced AI technology.</p>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: "AI Talent Discovery",
                  desc: "Find qualified candidates instantly using AI-powered sourcing and matching algorithms.",
                  icon: <FaRobot className="h-7 w-7" />
                },
                {
                  title: "Intelligent Candidate Ranking",
                  desc: "Automatically prioritize candidates based on skills, relevance, and hiring compatibility.",
                  icon: <FaBrain className="h-7 w-7" />
                },
                {
                  title: "Recruitment Workflow Automation",
                  desc: "Automate sourcing, outreach, follow-ups, and interview scheduling.",
                  icon: <FaCogs className="h-7 w-7" />
                },
                {
                  title: "Verified Candidate Access",
                  desc: "Connect with trusted candidates with verified skills and validated contact details.",
                  icon: <FaCheckCircle className="h-7 w-7" />
                },
                {
                  title: "Recruitment Performance Analytics",
                  desc: "Monitor recruiter productivity, hiring KPIs, sourcing performance, and conversion rates.",
                  icon: <FaChartPie className="h-7 w-7" />
                },
                {
                  title: "Multi-Platform Integration",
                  desc: "Integrate seamlessly with ATS, CRM, HRMS, and communication platforms.",
                  icon: <FaLink className="h-7 w-7" />
                },
                {
                  title: "Global Hiring Reach",
                  desc: "Hire talent across industries, countries, remote teams, and executive leadership roles.",
                  icon: <FaGlobe className="h-7 w-7" />
                },
                {
                  title: "Smart Outreach Tools",
                  desc: "Send personalized recruiter messages at scale using AI-powered communication tools.",
                  icon: <FaEnvelope className="h-7 w-7" />
                }
              ].map((feature, i) => (
                <div key={i} className=" rounded-2xl bg-slate-50 px-5 py-5 shadow-sm hover:bg-white hover:shadow-md transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl text-white group-hover:scale-110 transition-transform shadow-sm" style={{ background: 'linear-gradient(135deg, #0080FF 0%, #087BF3 7.14%, #0E76E7 14.29%, #1371DB 21.43%, #166BCF 28.57%, #1866C3 35.71%, #1A61B7 42.86%, #1C5CAC 50%, #1D57A0 57.14%, #1E5295 64.29%, #1E4D8A 71.43%, #1E497F 78.57%, #1E4474 85.71%, #1E3F69 92.86%, #1E3A5F 100%)' }}>
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-md font-bold text-slate-900 mb-1">{feature.title}</h3>
                     <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
