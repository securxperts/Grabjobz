import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
    Sparkles,
    TrendingUp,
    Users,
    Award,
    ArrowRight,
    Zap,
    Star,
    Rocket,
    Target,
    Eye,
    Gift,
} from "lucide-react";

// Custom Building2 icon as defined in user's request
const Building2 = ({ className }) => (
    <svg
        className={className}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
    </svg>
);

export default function Banner() {
    const navigate = useNavigate();
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 bg-[#F7F9FC]">
            {/* Floating Particles Background */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-[#185FA5] rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.1, 0.4, 0.1],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            {/* Large Gradient Orbs */}
            <motion.div
                className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-10"
                style={{
                    background: "radial-gradient(circle, #185FA5 0%, transparent 70%)",
                }}
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity }}
            />

            <motion.div
                className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-10"
                style={{
                    background: "radial-gradient(circle, #042C53 0%, transparent 70%)",
                }}
                animate={{
                    scale: [1, 1.3, 1],
                    rotate: [0, -90, 0],
                }}
                transition={{ duration: 25, repeat: Infinity }}
            />

            <div className="max-w-7xl mx-auto w-full relative z-10 px-6 py-20">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    {/* Left: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="space-y-8"
                    >
                        {/* Badge */}
                        <motion.div
                            className="inline-flex items-center gap-3 px-5 py-2 bg-white rounded-full border border-[#185FA5]/10 shadow-md"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            whileHover={{
                                scale: 1.05,
                                borderColor: "rgba(24, 95, 165, 0.3)",
                            }}
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                            >
                                <Sparkles className="w-5 h-5 text-[#185FA5]" />
                            </motion.div>

                            <span className="text-[#042C53] font-bold text-sm tracking-wide">
                                AI-Powered Job Platform
                            </span>

                            <motion.div
                                className="px-2.5 py-0.5 bg-gradient-to-r from-[#185FA5] to-[#042C53] rounded-full"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <span className="text-white text-[10px] font-black">NEW</span>
                            </motion.div>
                        </motion.div>

                        {/* Main Headline */}
                        <div className="space-y-4">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <h1 className="text-6xl lg:text-7xl font-black leading-tight text-[#042C53]">
                                    Find Your <br />
                                    <span className="relative inline-block">
                                        <span className="text-[#185FA5]">Dream</span>
                                        <motion.div
                                            className="absolute -inset-1 bg-[#185FA5]/5 rounded-xl -z-10"
                                            animate={{
                                                scale: [1, 1.05, 1],
                                            }}
                                            transition={{ duration: 3, repeat: Infinity }}
                                        />
                                    </span>
                                    {" "}
                                    <span className="relative inline-block ml-2">
                                        <span className="bg-gradient-to-r from-[#185FA5] via-[#042C53] to-[#185FA5] bg-clip-text text-transparent">
                                            Job
                                        </span>
                                        <motion.div
                                            className="absolute -bottom-2 left-0 right-0 h-1.5 bg-gradient-to-r from-[#185FA5] to-[#042C53] rounded-full"
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ delay: 1, duration: 0.8 }}
                                        />
                                        <motion.div
                                            className="absolute -top-4 -right-8"
                                            animate={{ rotate: 360 }}
                                            transition={{
                                                duration: 5,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                        >
                                            <Star className="w-6 h-6 text-[#185FA5] fill-[#185FA5]" />
                                        </motion.div>
                                    </span>
                                </h1>
                            </motion.div>

                            <motion.h2
                                className="text-4xl lg:text-5xl font-black text-[#042C53]"
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.9 }}
                            >
                                Faster with AI-Powered
                                <br />
                                <span className="relative inline-block">
                                    Career Matching
                                    <motion.div
                                        className="absolute -right-12 top-1 w-9 h-9 bg-[#185FA5] rounded-full flex items-center justify-center shadow-lg"
                                        animate={{
                                            scale: [1, 1.15, 1],
                                            rotate: [0, 180, 360],
                                        }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                    >
                                        <Zap className="w-5 h-5 text-white fill-white" />
                                    </motion.div>
                                </span>
                            </motion.h2>
                        </div>

                        {/* Description */}
                        <motion.p
                            className="text-xl text-gray-700 leading-relaxed font-medium max-w-xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.1 }}
                        >
                            GrabJobZ connects skilled professionals with{" "}
                            <span className="font-bold text-[#185FA5]">top employers</span>
                            , using advanced AI-powered job matching,{" "}
                            <span className="font-bold text-[#185FA5]">ATS resume optimization</span>
                            , and verified hiring opportunities across multiple industries.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            className="flex flex-wrap gap-4 pt-4"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.3 }}
                        >
                            <motion.button
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: "0 15px 40px rgba(24, 95, 165, 0.3)",
                                }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => window.location.href = 'https://futurejobs.ai/waitlist'}
                                className="group relative px-8 py-5 bg-gradient-to-r from-[#185FA5] to-[#042C53] text-white rounded-xl font-bold text-lg shadow-xl overflow-hidden"
                            >
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0"
                                    animate={{ x: [-200, 200] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                />
                                <span className="relative flex items-center gap-2">
                                    Start Free Today
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                                </span>
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05, backgroundColor: "rgba(24, 95, 165, 0.05)" }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => {
                                    navigate("/");
                                    setTimeout(() => {
                                        const el = document.getElementById("video-tour");
                                        if (el) el.scrollIntoView({ behavior: "smooth" });
                                    }, 500);
                                }}
                                className="px-8 py-5 bg-white text-[#185FA5] rounded-xl font-bold text-lg border-2 border-[#185FA5] transition-colors shadow-md"
                            >
                                Watch Demo
                            </motion.button>
                        </motion.div>

                        {/* Animated Stats */}
                        <motion.div
                            className="flex flex-wrap gap-10 pt-6"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 }}
                        >
                            {[
                                {
                                    icon: Users,
                                    value: "50K+",
                                    label: "Active Job Openings",
                                    color: "from-[#185FA5] to-[#042C53]",
                                },
                                {
                                    icon: Building2,
                                    value: "10K+",
                                    label: " verified Hiring Companies",
                                    color: "from-[#042C53] to-[#185FA5]",
                                },
                                {
                                    icon: TrendingUp,
                                    value: "98%",
                                    label: "candidate Success Rate",
                                    color: "from-[#185FA5] to-[#185FA5]",
                                },
                            ].map((stat, index) => {
                                const Icon = stat.icon;

                                return (
                                    <motion.div
                                        key={index}
                                        className="space-y-1.5"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{
                                            delay: 1.6 + index * 0.1,
                                            type: "spring",
                                            bounce: 0.5,
                                        }}
                                        whileHover={{ y: -5 }}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <div
                                                className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-md`}
                                            >
                                                <Icon className="w-5 h-5 text-white" />
                                            </div>
                                            <div
                                                className={`text-4xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                                            >
                                                {stat.value}
                                            </div>
                                        </div>
                                        <div className="text-gray-500 font-bold text-xs uppercase tracking-wider ml-1">
                                            {stat.label}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </motion.div>

                    {/* Right Side */}
                    <motion.div
                        className="relative h-[500px] lg:h-[650px]"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                    >
                        {/* Massive Glow */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-[#185FA5] via-[#042C53] to-[#185FA5] rounded-full blur-[80px] opacity-20"
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 90, 180, 270, 360],
                            }}
                            transition={{ duration: 15, repeat: Infinity }}
                        />

                        <div className="relative h-full flex items-center justify-center">
                            {/* Main Card */}
                            <motion.div
                                className="absolute w-[380px]"
                                animate={{
                                    y: [0, -12, 0],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                <div className="relative bg-white rounded-[40px] p-8 shadow-2xl border border-gray-100 overflow-hidden">
                                    {/* Header Decoration */}
                                    <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-[#185FA5] via-[#042C53] to-[#185FA5] overflow-hidden opacity-95">
                                        <motion.div
                                            className="absolute inset-0 opacity-10"
                                            style={{
                                                backgroundImage:
                                                    "radial-gradient(circle at 15px 15px, white 1.5px, transparent 0)",
                                                backgroundSize: "30px 30px",
                                            }}
                                            animate={{
                                                backgroundPosition: ["0px 0px", "30px 30px"],
                                            }}
                                            transition={{
                                                duration: 15,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                        />
                                    </div>

                                    <div className="relative space-y-6">
                                        {/* Profile */}
                                        <div className="flex items-center gap-4 pt-6">
                                            <motion.div
                                                className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-[#185FA5] text-2xl font-black shadow-xl border-4 border-white"
                                                whileHover={{ scale: 1.1 }}
                                            >
                                                AK
                                            </motion.div>
                                            <div className="pt-2">
                                                <h3 className="font-bold text-2xl text-white mb-0.5">
                                                    Alex Kumar
                                                </h3>
                                                <p className="text-white/80 text-sm font-semibold">
                                                    Full Stack Developer
                                                </p>
                                            </div>
                                        </div>

                                        {/* ATS Score */}
                                        <div
                                            className="rounded-3xl p-6 border border-gray-100"
                                            style={{
                                                background: 'linear-gradient(135deg, #F7F9FC 0%, #F9FAFD 25%, #FBFCFE 50%, #FDFDFE 75%, #FFFFFF 100%)',
                                                boxShadow: '0px 10.59px 13.23px -7.94px rgba(0,0,0,0.1), 0px 26.46px 33.08px -6.62px rgba(0,0,0,0.1)'
                                            }}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-gray-500 font-bold text-xs uppercase tracking-wider mb-1">
                                                        ATS Score
                                                    </p>
                                                    <motion.p
                                                        className="text-6xl font-black"
                                                        style={{
                                                            background: 'linear-gradient(90deg, #185FA5 0%, #165B9F 7.14%, #155799 14.29%, #135493 21.43%, #12508D 28.57%, #104C87 35.71%, #0E4881 42.86%, #0D457B 50%, #0B4175 57.14%, #0A3D6F 64.29%, #083A69 71.43%, #073664 78.57%, #06335E 85.71%, #052F59 92.86%, #042C53 100%)',
                                                            WebkitBackgroundClip: 'text',
                                                            WebkitTextFillColor: 'transparent',
                                                        }}
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        transition={{
                                                            delay: 1.5,
                                                            type: "spring",
                                                            bounce: 0.5,
                                                        }}
                                                    >
                                                        92%
                                                    </motion.p>
                                                </div>

                                                <div className="relative w-24 h-24">
                                                    <svg className="w-24 h-24 transform -rotate-90">
                                                        <circle
                                                            cx="48"
                                                            cy="48"
                                                            r="42"
                                                            stroke="#E5E7EB"
                                                            strokeWidth="8"
                                                            fill="none"
                                                        />
                                                        <motion.circle
                                                            cx="48"
                                                            cy="48"
                                                            r="42"
                                                            stroke="url(#heroScoreGradient)"
                                                            strokeWidth="8"
                                                            fill="none"
                                                            strokeLinecap="round"
                                                            strokeDasharray="263.89"
                                                            initial={{ strokeDashoffset: 263.89 }}
                                                            animate={{ strokeDashoffset: 263.89 - (263.89 * 92) / 100 }}
                                                            transition={{ delay: 1.5, duration: 2 }}
                                                        />
                                                        <defs>
                                                            <linearGradient id="heroScoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                                <stop offset="0%" stopColor="#185FA5" />
                                                                <stop offset="100%" stopColor="#042C53" />
                                                            </linearGradient>
                                                        </defs>
                                                    </svg>
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <Rocket className="w-8 h-8 text-[#185FA5]" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Stats Grid */}
                                        <div className="grid grid-cols-3 gap-3">
                                            {[
                                                { icon: Eye, value: "847", label: "Views" },
                                                { icon: Target, value: "23", label: "Matches" },
                                                { icon: Gift, value: "12", label: "Offers" },
                                            ].map((stat, i) => (
                                                <div
                                                    key={i}
                                                    className="rounded-2xl p-4 text-center shadow-sm"
                                                    style={{
                                                        background: 'linear-gradient(135deg, #FFFFFF 0%, #FDFDFE 25%, #FBFCFE 50%, #F9FAFD 75%, #F7F9FC 100%)',
                                                        border: '1.65px solid rgba(24, 95, 165, 0.1)'
                                                    }}
                                                >
                                                    <div
                                                        className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2"
                                                        style={{ background: 'linear-gradient(135deg, #185FA5 0%, #165B9F 7.14%, #155799 14.29%, #135493 21.43%, #12508D 28.57%, #104C87 35.71%, #0E4881 42.86%, #0D457B 50%, #0B4175 57.14%, #0A3D6F 64.29%, #083A69 71.43%, #073664 78.57%, #06335E 85.71%, #052F59 92.86%, #042C53 100%)' }}
                                                    >
                                                        <stat.icon className="w-5 h-5 text-white" />
                                                    </div>
                                                    <p className="text-xl font-black text-[#042C53]">{stat.value}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase">{stat.label}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Decorative Background Cards */}
                            <div className="absolute -z-10 w-[380px] h-[450px] bg-[#185FA5]/50 rounded-[40px] rotate-3 translate-x-4"></div>
                            <div className="absolute -z-20 w-[380px] h-[450px] bg-[#185FA5]/70 rounded-[40px] -rotate-3 -translate-x-4"></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}