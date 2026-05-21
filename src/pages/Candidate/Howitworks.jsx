import React from "react";
import {
    FiUserPlus,
    FiFileText,
    FiBriefcase,
} from "react-icons/fi";
import { LuHandshake } from "react-icons/lu";

const steps = [
    {
        id: 1,
        icon: <FiUserPlus className="w-8 h-8 text-[#1877F2]" />,
        title: "Create Your Profile",
        desc: "Build your professional profile in minutes by uploading your resume or importing details directly from LinkedIn.",
        bgColor: "bg-blue-50",
    },
    {
        id: 2,
        icon: <FiFileText className="w-8 h-8 text-[#1877F2]" />,
        title: "Generate an ATS Resume",
        desc: "Paste any job description and our AI instantly creates a tailored ATS-ready resume optimized for recruiter searches",
        bgColor: "bg-blue-50",
    },
    {
        id: 3,
        icon: <LuHandshake className="w-8 h-8 text-[#1877F2]" />,
        title: "Get Matched with Recruiters",
        desc: "Verified recruiters actively search profiles on GrabJobZ every week, helping candidates receive direct interview opportunities",
        bgColor: "bg-blue-50",
    },
    {
        id: 4,
        icon: <FiBriefcase className="w-8 h-8 text-[#1877F2]" />,
        title: "Attend Interviews & Get Hired",
        desc: "Receive interview invitations, prepare with AI-assisted interview guidance, and negotiate better salary packages confidently",
        bgColor: "bg-blue-50",
    },
];

export default function Howitworks() {
    return (
        <section
            id="how-it-works"
            className="py-20 px-6 md:px-12 lg:px-24 bg-white relative overflow-hidden"
        >
            {/* Heading Section */}
            <div className="text-center mb-20">
                <h2 className="text-[44px] md:text-[46px] font-extrabold text-[#042C53] mb-2">
                    HOW IT{" "}
                    <span
                        style={{
                            background:
                                "linear-gradient(90deg, #185FA5 0%, #1867AB 7.14%, #176FB2 14.29%, #1777B8 21.43%, #167FBE 28.57%, #1588C5 35.71%, #1490CB 42.86%, #1398D2 50%, #11A1D8 57.14%, #0FA9DF 64.29%, #0DB2E5 71.43%, #0BBAEB 78.57%, #07C3F2 85.71%, #04CBF8 92.86%, #00D4FF 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        WORKS
                    </span>
                </h2>

                <p className="text-[18px] text-[#4A5565] font-medium max-w-2xl mx-auto">
                    From profile creation to interview calls — here’s how GrabJobZ helps
                    candidates get hired faster.
                </p>
            </div>

            {/* Steps Grid */}
            <div className="max-w-7xl mx-auto relative">
                {/* Wavy Connection Line */}
                <div className="hidden lg:block absolute top-[35%] left-0 w-full h-[100px] z-0 overflow-hidden">
                    <svg
                        className="w-full h-full"
                        viewBox="0 0 1200 100"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M0,50 C200,100 400,0 600,50 C800,100 1000,0 1200,50"
                            stroke="#1877F2"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray="4,4"
                            className="opacity-20"
                        />
                    </svg>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className="flex flex-col items-start group h-full"
                        >
                            {/* Card */}
                            <div className="relative w-full h-full bg-white rounded-[32px] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-50 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-2">
                                {/* Number Badge */}
                                <div
                                    className="absolute -top-4 -left-4 w-10 h-10 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg z-20"
                                    style={{
                                        background:
                                            "linear-gradient(135deg, #185FA5 0%, #1867AB 7.14%, #176FB2 14.29%, #1777B8 21.43%, #167FBE 28.57%, #1588C5 35.71%, #1490CB 42.86%, #1398D2 50%, #11A1D8 57.14%, #0FA9DF 64.29%, #0DB2E5 71.43%, #0BBAEB 78.57%, #07C3F2 85.71%, #04CBF8 92.86%, #00D4FF 100%)",
                                    }}
                                >
                                    {step.id}
                                </div>

                                {/* Icon */}
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-500"
                                    style={{
                                        background:
                                            "linear-gradient(135deg, rgba(24, 95, 165, 0.1) 0%, rgba(0, 212, 255, 0.1) 100%)",
                                    }}
                                >
                                    {step.icon}
                                </div>

                                {/* Text */}
                                <h3 className="text-[22px] font-bold text-[#042C53] mb-2 group-hover:text-[#1877F2] transition-colors">
                                    {step.title}
                                </h3>

                                <p className="text-gray-500 text-[14px] font-medium">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-50 rounded-full blur-[100px] -z-10 opacity-50" />

            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-50 rounded-full blur-[120px] -z-10 opacity-50" />
        </section>
    );
}
