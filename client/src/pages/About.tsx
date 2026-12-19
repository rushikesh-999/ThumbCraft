import { motion } from "motion/react";
import { Sparkles, Eye, Layers, Zap, Target, Palette, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SoftBackdrop from "../components/SoftBackdrop";
import SectionTitle from "../components/SectionTitle";
import CTASection from "../sections/CTASection";

const pillars = [
    {
        icon: Target,
        title: "Built for Higher CTR",
        description:
            "Every layout, color scheme, and prompt preset is tuned to stand out in crowded YouTube feeds and earn more clicks.",
    },
    {
        icon: Sparkles,
        title: "AI-Powered Creativity",
        description:
            "Turn a video title and a short idea into polished, scroll-stopping thumbnails in seconds—no complex design tools required.",
    },
    {
        icon: Eye,
        title: "Real YouTube Preview",
        description:
            "Check how your thumbnail actually looks in a feed context before you download and publish your video.",
    },
];

const steps = [
    {
        number: "01",
        icon: Palette,
        title: "Describe your video",
        description: "Enter your video title, choose an aspect ratio, and pick a visual style and color palette.",
    },
    {
        number: "02",
        icon: Zap,
        title: "Generate with AI",
        description: "ThumbCraft builds a tailored thumbnail concept designed to match your topic and tone.",
    },
    {
        number: "03",
        icon: Download,
        title: "Preview & download",
        description: "Inspect it inside the YouTube preview, save it to your generations, and download when ready.",
    },
];

const features = [
    {
        icon: Layers,
        title: "Multiple Styles & Ratios",
        description: "Switch between bold, minimalist, illustrated, photorealistic, and tech-focused aesthetics in 16:9, 1:1, or 9:16.",
    },
    {
        icon: Zap,
        title: "Fast Creator Workflow",
        description: "Go from idea to upload-ready artwork in a single page without juggling templates or layers.",
    },
    {
        icon: Sparkles,
        title: "Saved Generation Library",
        description: "Keep all your generated thumbnails organized under My Generations so you can revisit or reuse them anytime.",
    },
    {
        icon: Eye,
        title: "Feed-Ready Confidence",
        description: "Preview framing, contrast, and readability alongside realistic video metadata before going live.",
    },
];

export default function About() {
    const navigate = useNavigate();

    return (
        <div className="relative overflow-x-clip pt-32 pb-10">
            <SoftBackdrop />

            {/* Hero */}
            <section className="px-6 md:px-16 lg:px-24 xl:px-32 text-center max-w-4xl mx-auto">
                <motion.p
                    className="inline-block font-medium text-pink-500 px-6 py-2 rounded-full bg-pink-950/70 border border-pink-800"
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 280, damping: 60 }}
                >
                    About ThumbCraft
                </motion.p>

                <motion.h1
                    className="mt-6 text-4xl md:text-6xl font-semibold leading-tight"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 60, delay: 0.05 }}
                >
                    Helping creators make thumbnails{" "}
                    <span className="bg-linear-to-r from-white to-pink-400 text-transparent bg-clip-text">
                        worth clicking
                    </span>
                </motion.h1>

                <motion.p
                    className="mt-6 text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 60, delay: 0.1 }}
                >
                    ThumbCraft is an AI thumbnail generator designed for YouTubers, educators, and
                    independent creators who want eye-catching visuals without spending hours in
                    editing software.
                </motion.p>

                <motion.div
                    className="mt-8 flex flex-wrap items-center justify-center gap-4"
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 60, delay: 0.15 }}
                >
                    <button
                        onClick={() => navigate("/generate")}
                        className="px-8 py-3 bg-pink-600 hover:bg-pink-700 active:scale-95 transition-all rounded-full font-medium text-white"
                    >
                        Start Generating
                    </button>
                    <button
                        onClick={() => navigate("/")}
                        className="px-8 py-3 bg-white/10 hover:bg-white/15 border border-white/15 active:scale-95 transition-all rounded-full font-medium text-white"
                    >
                        Back to Home
                    </button>
                </motion.div>
            </section>

            {/* Mission Pillars */}
            <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-6xl mx-auto mt-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {pillars.map((pillar, index) => {
                        const Icon = pillar.icon;
                        return (
                            <motion.div
                                key={pillar.title}
                                className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-pink-600/50 transition"
                                initial={{ y: 60, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 260, damping: 65, delay: index * 0.06 }}
                            >
                                <div className="size-11 rounded-xl bg-pink-950/80 border border-pink-800/80 flex items-center justify-center text-pink-500">
                                    <Icon className="size-5" />
                                </div>
                                <h2 className="mt-5 text-lg font-semibold text-white">{pillar.title}</h2>
                                <p className="mt-2 text-slate-300 leading-relaxed">{pillar.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* How it works */}
            <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-6xl mx-auto">
                <SectionTitle
                    text1="How It Works"
                    text2="From idea to thumbnail in three steps"
                    text3="A straightforward workflow built so you can focus on making great videos while ThumbCraft handles the first impression."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={step.number}
                                className="relative rounded-2xl bg-white/5 border border-white/10 p-6"
                                initial={{ y: 60, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 260, damping: 65, delay: index * 0.07 }}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-semibold text-pink-500/80">{step.number}</span>
                                    <Icon className="size-5 text-slate-300" />
                                </div>
                                <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
                                <p className="mt-2 text-slate-300 leading-relaxed">{step.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Why creators choose ThumbCraft */}
            <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-6xl mx-auto">
                <SectionTitle
                    text1="Why ThumbCraft"
                    text2="Everything you need for standout visuals"
                    text3="Purpose-built features that keep your branding sharp and your publishing schedule moving."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                    {features.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.title}
                                className="flex gap-4 rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-pink-600/40 transition"
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 260, damping: 65, delay: index * 0.05 }}
                            >
                                <div className="size-10 shrink-0 rounded-lg bg-pink-950/80 border border-pink-800/80 flex items-center justify-center text-pink-500">
                                    <Icon className="size-5" />
                                </div>
                                <div>
                                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                                    <p className="mt-1.5 text-slate-300 leading-relaxed">{item.description}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            <CTASection />
        </div>
    );
}