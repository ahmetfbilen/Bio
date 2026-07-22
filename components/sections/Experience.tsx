"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        company: "LC Waikiki",
        role: "IT Intern",
        period: "07/2025 - 08/2025",
        description: "Developed backend services with ASP.NET Core Web API and frontend applications with React. Designed databases in MSSQL using Entity Framework, LINQ, and T-SQL. Gained experience in Scrum methodology, KPI tracking, OOP, and Design Patterns.",
    },
    {
        company: "Ben&Jerry's",
        role: "Sales Representative",
        period: "08/2024 - 09/2024",
        description: "Prepared and served ice cream orders, handled cash transactions, and educated customers on flavors and products to enhance their experience in Hyannis, Massachusetts.",
    },
    {
        company: "Hy-Line Cruises",
        role: "Crew Member",
        period: "06/2024 - 09/2024",
        description: "Ensured passenger safety and comfort, followed emergency procedures, and collaborated with crew for smooth operations in Hyannis, Massachusetts.",
    },
    {
        company: "Güven Trust Turizm",
        role: "Tour Guide Assistant",
        period: "10/2022 - 05/2024",
        description: "Assisted the lead tour guide by providing engaging tours, offering insights into attractions, and ensuring the comfort and safety of tourists.",
    },
];

export default function Experience() {
    return (
        <section id="experience" className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                        <span className="text-primary font-mono">03.</span> Experience
                    </h2>

                    <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative pl-8 md:pl-12"
                            >
                                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background" />

                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                    <span className="text-sm font-mono text-primary/80">{exp.period}</span>
                                </div>

                                <h4 className="text-lg text-primary mb-4">{exp.company}</h4>
                                <p className="text-gray-400 leading-relaxed">
                                    {exp.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
