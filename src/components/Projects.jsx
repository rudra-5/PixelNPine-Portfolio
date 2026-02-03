import { ExternalLink, Github } from 'lucide-react';
import styles from './Projects.module.css';

const projects = [
    {
        title: 'E-Commerce Platform',
        description: 'A full-featured online store with product management, shopping cart, and secure checkout. Built with React and Node.js.',
        tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        github: '#',
        live: '#'
    },
    {
        title: 'Task Management App',
        description: 'Collaborative project management tool with real-time updates, task assignments, and progress tracking.',
        tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebSocket'],
        github: '#',
        live: '#'
    },
    {
        title: 'Portfolio Website',
        description: 'Modern, responsive portfolio website showcasing creative work with smooth animations and clean design.',
        tags: ['React', 'CSS Modules', 'Vite'],
        github: '#',
        live: '#'
    },
    {
        title: 'Weather Dashboard',
        description: 'Real-time weather application with location-based forecasts, interactive maps, and historical data visualization.',
        tags: ['React', 'Weather API', 'Chart.js'],
        github: '#',
        live: '#'
    },
    {
        title: 'Blog Platform',
        description: 'Content management system with markdown support, user authentication, and SEO optimization.',
        tags: ['Next.js', 'Prisma', 'MDX'],
        github: '#',
        live: '#'
    },
    {
        title: 'Mobile Fitness App',
        description: 'Cross-platform fitness tracking application with workout plans, progress charts, and social features.',
        tags: ['React Native', 'Firebase', 'Redux'],
        github: '#',
        live: '#'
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
                                <a href={project.github} aria-label="View code on GitHub" target="_blank" rel="noopener noreferrer">
                                    <Github size={18} />
                                    <span>Code</span>
                                </a>
                                <a href={project.live} aria-label="View live project" target="_blank" rel="noopener noreferrer">
                                    <ExternalLink size={18} />
                                    <span>Live</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
