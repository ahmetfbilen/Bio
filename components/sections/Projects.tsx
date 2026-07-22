"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";

const projects = [
    {
        title: "E-Commerce Website",
        description: "Built a full-stack e-commerce platform with a .NET Core Web API backend and React frontend. Designed the MSSQL database with Entity Framework and LINQ, and integrated an Ollama-based AI chatbot for customer support.",
        tags: ["ASP.NET Core", "React", "MSSQL", "Ollama AI", "Entity Framework"],
        github: "https://github.com/ahmetfbilen/FullStack-E-Commerce",
        demo: "#",
    },
    {
        title: "Hospital Management System",
        description: "Developed a web-based system to streamline healthcare operations for doctors and patients. Built using ASP.NET MVC 5 and Razor Pages.",
        tags: ["ASP.NET MVC 5", "C#", "Razor Pages", "JavaScript", "HTML/CSS"],
        github: "#",
        demo: "#",
    },
    {
        title: "Güzelbahçe Ziraat Marketplace",
        description: "A fully functional e-commerce marketplace for agricultural products. Built with WordPress, WooCommerce, and Elementor, featuring a custom design and secure payment integration.",
        tags: ["WordPress", "WooCommerce", "Elementor", "PHP", "CSS"],
        github: "#",
        demo: "https://guzelbahceziraat.com/",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-6xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                        <span className="text-primary font-mono">04.</span> Featured Projects
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group bg-background border border-white/5 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="h-48 bg-muted relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
                                    {/* Placeholder for project image */}
                                    <div className="w-full h-full flex items-center justify-center text-gray-600 font-mono">
                                        {project.title}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>
                                        <div className="flex gap-4">
                                            <Link href={project.github} className="text-gray-400 hover:text-primary transition-colors">
                                                <Github className="w-5 h-5" />
                                            </Link>
                                            <Link href={project.demo} className="text-gray-400 hover:text-primary transition-colors">
                                                <ExternalLink className="w-5 h-5" />
                                            </Link>
                                        </div>
                                    </div>

                                    <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="text-xs font-mono text-primary/80 bg-primary/10 px-2 py-1 rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
