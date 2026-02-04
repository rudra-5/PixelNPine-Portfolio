import { ExternalLink, Github } from 'lucide-react';
import styles from './Projects.module.css';

const projects = [
    {
        title: 'Artspace – Boutique Design & Events Studio',
        description: 'Client website for Artspace, a boutique design and events studio, showcasing their services, portfolio, and brand story with a clean, modern layout.',
        tags: ['Client Project', 'Next.js', 'Responsive Design'],
        github: null,
        live: 'https://artspace.ae/'
    },
    {
        title: 'Responsible Solutions IT Services (RSIS UAE)',
        description: 'Client website for Responsible Solutions IT Services (RSIS UAE), presenting their services and company information with a professional, business-focused design.',
        tags: ['Client Project', 'Corporate Website', 'Responsive Design'],
        github: null,
        live: 'https://www.rsisuae.com/'
    },
    {
        title: 'UOWD Tech Club Website',
        description: 'Official website for the UOWD Tech Club, built to highlight events, initiatives, and resources for students interested in technology.',
        tags: ['Community', 'React', 'Open Source'],
        github: 'https://github.com/UOWD-Tech-Club/Tech-Club-Website',
        live: null
    },
    {
        title: 'EdVerse',
        description: 'An educational platform project focused on delivering interactive learning experiences, built as a collaborative effort.',
        tags: ['Education', 'Web App', 'Team Project'],
        github: 'https://github.com/BuildersFTW/EdVerse',
        live: null
    }
];

const Projects = () => {
    return (
        <section id="projects" className={`${styles.projects} section`}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className="reveal">Our Projects</h2>
                    <p className="reveal">
                        A selection of work we&apos;ve built together
                    </p>
                </div>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`${styles.card} reveal`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className={styles.cardContent}>
                                <h3>{project.title}</h3>
                                <p className={styles.description}>{project.description}</p>
                                
                                <div className={styles.tags}>
                                    {project.tags.map((tag, tagIndex) => (
                                        <span key={tagIndex} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                            
                            <div className={styles.cardLinks}>
                                {project.github && (
                                    <a href={project.github} aria-label="View code on GitHub" target="_blank" rel="noopener noreferrer">
                                        <Github size={18} />
                                        <span>Code</span>
                                    </a>
                                )}
                                {project.live && (
                                    <a href={project.live} aria-label="View live project" target="_blank" rel="noopener noreferrer">
                                        <ExternalLink size={18} />
                                        <span>Live</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
