"use client";

import { motion } from "framer-motion";

const skills = [
    { category: "Frontend", items: ["React", "HTML", "CSS", "JavaScript", "Tailwind CSS", "Flutter"] },
    { category: "Backend", items: [".NET Core", "ASP.NET Web API", "C#", "Entity Framework", "T-SQL", "Python", "C", "C++"] },
    { category: "Tools & Concepts", items: ["MSSQL", "OOP", "Design Patterns", "Scrum", "Git", "VS Code"] },
];

export default function Skills() {
    return (
        <section id="skills" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-5xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                        <span className="text-primary font-mono">02.</span> Skills
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {skills.map((skillGroup, index) => (
                            <motion.div
                                key={skillGroup.category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-background border border-white/5 p-6 rounded-xl hover:border-primary/50 transition-colors"
                            >
                                <h3 className="text-xl font-bold mb-4 text-primary">{skillGroup.category}</h3>
                                <ul className="space-y-2">
                                    {skillGroup.items.map((skill) => (
                                        <li key={skill} className="flex items-center gap-2 text-gray-400">
                                            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
