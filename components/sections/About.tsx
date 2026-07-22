"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 bg-background relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                        <span className="text-primary font-mono">01.</span> About Me
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-gray-400 leading-relaxed">
                            <p>
                                Motivated software developer with a strong focus on full-stack development, specializing in React for frontend and .NET Core for backend, complemented by experience in C, C++, and Python.
                            </p>
                            <p>
                                Interested in artificial intelligence and eager to explore its applications in modern web solutions. Previous roles in sales and as a crew member have sharpened my skills in customer service, problem-solving, and attention to detail.
                            </p>
                            <p>
                                Passionate about web development, dedicated to continuous learning, and eager to leverage my expertise to deliver innovative and user-friendly solutions.
                            </p>
                        </div>

                        <div className="relative group">
                            <div className="absolute inset-0 bg-primary/20 rounded-lg transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
                            <div className="relative bg-muted rounded-lg overflow-hidden border border-white/10 aspect-square flex items-center justify-center">
                                <img
                                    src="/img/5x5.jpg"
                                    alt="Ahmet Faruk Bilen"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
