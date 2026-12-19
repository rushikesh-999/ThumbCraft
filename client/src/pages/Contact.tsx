import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Mail, MessageSquare, Clock, Send, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import SoftBackdrop from "../components/SoftBackdrop";
import SectionTitle from "../components/SectionTitle";

const contactInfo = [
    {
        icon: Mail,
        title: "Email Us",
        value: "support@thumbcraft.app",
        description: "Send us a message for support, feedback, or partnership inquiries.",
    },
    {
        icon: Clock,
        title: "Response Time",
        value: "Within 24 hours",
        description: "We review incoming creator requests Monday through Friday.",
    },
    {
        icon: MessageSquare,
        title: "Creator Support",
        value: "Help & Feedback",
        description: "Share feature ideas or report any issues with thumbnail generation.",
    },
];

const faqs = [
    {
        question: "How quickly will I get a response?",
        answer: "Most messages are answered within one business day. For bugs or generation issues, include the video title and style you used so we can help faster.",
    },
    {
        question: "Can I request a new thumbnail style or aspect ratio?",
        answer: "Yes! Select 'Feature Request' in the topic dropdown and describe the style or workflow you would like to see added.",
    },
    {
        question: "Do you offer support for creator teams?",
        answer: "Yes, reach out with your channel size and monthly volume and we can share options tailored to your team.",
    },
];

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [topic, setTopic] = useState("General Support");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !message.trim()) {
            toast.error("Please fill in your name, email, and message.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            toast.error("Please enter a valid email address.");
            return;
        }

        setSubmitted(true);
        toast.success("Message received! We'll get back to you soon.");
        setName("");
        setEmail("");
        setTopic("General Support");
        setMessage("");
    };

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
                    Contact Us
                </motion.p>

                <motion.h1
                    className="mt-6 text-4xl md:text-6xl font-semibold leading-tight"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 60, delay: 0.05 }}
                >
                    Get in touch with{" "}
                    <span className="bg-linear-to-r from-white to-pink-400 text-transparent bg-clip-text">
                        ThumbCraft
                    </span>
                </motion.h1>

                <motion.p
                    className="mt-6 text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 60, delay: 0.1 }}
                >
                    Have a question, found a bug, or want to suggest a new feature? Drop us a note
                    and we&apos;ll help you keep creating standout thumbnails.
                </motion.p>
            </section>

            {/* Info Cards + Form */}
            <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-6xl mx-auto mt-16 grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
                <div className="lg:col-span-2 space-y-5">
                    {contactInfo.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.title}
                                className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-pink-600/50 transition"
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 260, damping: 65, delay: 0.08 + index * 0.06 }}
                            >
                                <div className="size-11 rounded-xl bg-pink-950/80 border border-pink-800/80 flex items-center justify-center text-pink-500">
                                    <Icon className="size-5" />
                                </div>
                                <h2 className="mt-4 text-base font-semibold text-white">{item.title}</h2>
                                <p className="mt-1 text-pink-400 font-medium">{item.value}</p>
                                <p className="mt-2 text-slate-300 leading-relaxed">{item.description}</p>
                            </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    className="lg:col-span-3 rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 65, delay: 0.12 }}
                >
                    <h2 className="text-2xl font-semibold text-white">Send us a message</h2>
                    <p className="mt-1.5 text-slate-300">
                        Fill out the form below and we&apos;ll respond as soon as we can.
                    </p>

                    {submitted && (
                        <div className="mt-5 flex items-start gap-3 rounded-xl bg-emerald-950/60 border border-emerald-700/60 p-4 text-emerald-200">
                            <CheckCircle2 className="size-5 shrink-0 mt-0.5 text-emerald-400" />
                            <div>
                                <p className="font-medium">Thanks for reaching out!</p>
                                <p className="text-emerald-200/80 mt-0.5">
                                    Your message has been submitted. Feel free to send another if you need anything else.
                                </p>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200 mb-2">
                                    Name
                                </label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        if (submitted) setSubmitted(false);
                                    }}
                                    placeholder="Your name"
                                    className="w-full px-4 py-3 rounded-lg border border-white/12 bg-black/40 text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200 mb-2">
                                    Email
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (submitted) setSubmitted(false);
                                    }}
                                    placeholder="you@example.com"
                                    className="w-full px-4 py-3 rounded-lg border border-white/12 bg-black/40 text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-200 mb-2">
                                Topic
                            </label>
                            <select
                                id="contact-topic"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-white/12 bg-zinc-950 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-500"
                            >
                                <option value="General Support">General Support</option>
                                <option value="Bug Report">Bug Report</option>
                                <option value="Feature Request">Feature Request</option>
                                <option value="Partnerships">Partnerships</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200 mb-2">
                                Message
                            </label>
                            <textarea
                                id="contact-message"
                                rows={5}
                                value={message}
                                onChange={(e) => {
                                    setMessage(e.target.value);
                                    if (submitted) setSubmitted(false);
                                }}
                                placeholder="Tell us how we can help..."
                                className="w-full px-4 py-3 rounded-lg border border-white/12 bg-black/40 text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-pink-600 hover:bg-pink-700 active:scale-95 transition-all rounded-full font-medium text-white"
                        >
                            <Send className="size-4" />
                            Send Message
                        </button>
                    </form>
                </motion.div>
            </section>

            {/* Quick FAQ */}
            <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-6xl mx-auto">
                <SectionTitle
                    text1="FAQ"
                    text2="Common questions"
                    text3="Quick answers before you send a message."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    {faqs.map((item, index) => (
                        <motion.div
                            key={item.question}
                            className="rounded-2xl bg-white/5 border border-white/10 p-6"
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 260, damping: 65, delay: index * 0.06 }}
                        >
                            <h3 className="text-base font-semibold text-white">{item.question}</h3>
                            <p className="mt-2 text-slate-300 leading-relaxed">{item.answer}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}