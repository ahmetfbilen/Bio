"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, FileDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section id="hero" className="min-h-[calc(100vh-4rem)] flex items-center justify-center relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-20" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-mono mb-6 border border-primary/20">
                            Hello, World! I'm
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            Ahmet Faruk <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Bilen</span>
                        </h1>
                        <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                            A passionate <span className="text-white font-medium">Software Developer</span> crafting modern, performant, and beautiful digital experiences.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link
                            href="#projects"
                            className="px-8 py-3 rounded-lg bg-primary text-black font-bold hover:bg-primary/90 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
                        >
                            View Projects <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="#contact"
                            className="px-8 py-3 rounded-lg border border-white/10 hover:bg-white/5 transition-colors w-full sm:w-auto justify-center flex items-center gap-2"
                        >
                            Contact Me
                        </Link>
                        <a
                            href="/CV.pdf"
                            download
                            className="px-8 py-3 rounded-lg border border-primary/40 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-200 w-full sm:w-auto flex items-center justify-center gap-2 font-medium"
                        >
                            <FileDown className="w-4 h-4" />
                            Download CV
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mt-12 flex items-center justify-center gap-6"
                    >
                        <a href="https://github.com/ahmetfbilen" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                            <Github className="w-6 h-6" />
                        </a>
                        <a href="https://www.linkedin.com/in/ahmet-faruk-bilen-a1a3062b1/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a href="mailto:ahmetfaruk_03@hotmail.com" className="text-gray-400 hover:text-primary transition-colors">
                            <Mail className="w-6 h-6" />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
