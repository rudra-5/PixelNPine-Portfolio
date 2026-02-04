import { Briefcase } from 'lucide-react';
import styles from './Experience.module.css';

const experiences = [
    {
        person: 'Rudra Lakhani',
        items: [
            {
                title: 'Head of Web Dev Team',
                company: 'University Tech Club',
                period: 'Jul 2025 - Present',
                description: 'Leading the Web Development team, guiding full stack projects and overseeing the tech club website and other key initiatives.'
            },
            {
                title: 'Full Stack Developer – Web Dev Team',
                company: 'University Tech Club',
                period: 'Sep 2024 - Jun 2025',
                description: 'Worked as a full stack developer in the Web Dev team, building multiple websites individually and in a team, including the main tech club website.'
            }
        ]
    },
    {
        person: 'Usman Farooq',
        items: [
            {
                title: 'Freelance Web Application Developer',
                company: 'LINKIVIA',
                period: '2024 - Present',
                description: 'Collaborated with a creative agency to build a tailored internal event management web app, delivered on time with strong client feedback and references.'
            },
            {
                title: 'Software Development Intern',
                company: 'FACTS Computer Software House',
                period: 'Jul 2024 – Aug 2024 · Dubai',
                description: 'Designed and developed an AI-powered chatbot to support inventory and data analysis, using modular architecture and data-aware responses. Recognized by senior developers and managers for innovation and performance.'
            }
        ]
    },
    {
        person: 'Hammad Durrani',
        items: [
            {
                title: 'Full Stack Developer',
                company: 'Freelance & Enterprise Projects',
                period: '2023 - Present',
                description: 'Architecting enterprise-grade applications for startups and established businesses. Delivering scalable, high-performance solutions using React, Next.js, TypeScript, Python, Node.js, and Django.'
            },
            {
                title: 'Computer Science Graduate',
                company: 'University of Wollongong Dubai',
                period: '2020 - 2024',
                description: 'Graduated with expertise in full-stack development, database architecture (PostgreSQL, MongoDB), and cloud deployment. Specialized in building production-ready solutions that balance technical precision with exceptional user experience.'
            }
        ]
    }
];

const Experience = () => {
    return (
        <section id="experience" className={`${styles.experience} section`}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className="reveal">Our Experience</h2>
                    <p className="reveal">
                        Professional backgrounds that bring diverse skills to every project
                    </p>
                </div>

                <div className={styles.grid}>
                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className={`${styles.column} reveal`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <h3 className={styles.personName}>{exp.person}</h3>

                            <div className={styles.timeline}>
                                {exp.items.map((item, itemIndex) => (
                                    <div key={itemIndex} className={styles.item}>
                                        <div className={styles.iconWrapper}>
                                            <Briefcase size={16} />
                                        </div>
                                        <div className={styles.content}>
                                            <h4>{item.title}</h4>
                                            <p className={styles.company}>{item.company}</p>
                                            <p className={styles.period}>{item.period}</p>
                                            <p className={styles.description}>{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
