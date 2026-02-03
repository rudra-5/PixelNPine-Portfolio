import { Briefcase } from 'lucide-react';
import styles from './Experience.module.css';

const experiences = [
    {
        person: 'Rudra Lakhani',
        items: [
            {
                title: 'Full Stack Developer',
                company: 'Tech Company',
                period: '2023 - Present',
                description: 'Building and maintaining web applications using React, Node.js, and AWS. Leading frontend architecture decisions.'
            },
            {
                title: 'Software Developer Intern',
                company: 'Startup Inc.',
                period: '2022 - 2023',
                description: 'Developed features for customer-facing applications. Collaborated with design team on UI/UX improvements.'
            }
        ]
    },
    {
        person: 'Usman Farooq',
        items: [
            {
                title: 'Software Engineer',
                company: 'Enterprise Solutions',
                period: '2023 - Present',
                description: 'Developing backend services and APIs. Working with databases and optimizing system performance.'
            },
            {
                title: 'Junior Developer',
                company: 'Digital Agency',
                period: '2022 - 2023',
                description: 'Built websites and web applications for various clients. Gained experience in agile development practices.'
            }
        ]
    },
    {
        person: 'Hammad Durrani',
        items: [
            {
                title: 'Developer',
                company: 'Software Firm',
                period: '2023 - Present',
                description: 'Working on diverse projects involving web and mobile development. Learning new technologies and frameworks.'
            },
            {
                title: 'Freelance Developer',
                company: 'Self-employed',
                period: '2022 - 2023',
                description: 'Completed various freelance projects for small businesses. Developed custom solutions to meet client needs.'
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
