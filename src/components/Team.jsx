import { Github, Linkedin, Mail } from 'lucide-react';
import styles from './Team.module.css';

const team = [
    {
        name: 'Rudra Lakhani',
        role: 'Full Stack Developer',
        bio: 'Passionate about building scalable web applications and creating seamless user experiences. Specializes in React, Node.js, and cloud technologies.',
        links: {
            github: 'https://github.com/rudra-5',
            linkedin: 'https://www.linkedin.com/in/rudra-lakhani-4b29601bb/',
            email: 'rudralakhani2005@gmail.com'
        }
    },
    {
        name: 'Usman Farooq',
        role: 'Software Engineer',
        bio: 'Dedicated to crafting efficient and maintainable code. Experienced in backend development, databases, and system architecture.',
        links: {
            github: '#',
            linkedin: '#',
            email: 'usman2431010@gmail.com'
        }
    },
    {
        name: 'Hammad Durrani',
        role: 'Developer',
        bio: 'Focused on delivering high-quality software solutions. Skilled in multiple programming languages and always eager to learn new technologies.',
        links: {
            github: '#',
            linkedin: '#',
            email: 'hammaddurrani2277@gmail.com'
        }
    }
];

const Team = () => {
    return (
        <section id="team" className={`${styles.team} section`}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className="reveal">Meet the Team</h2>
                    <p className="reveal">
                        Three developers with a shared passion for building great software
                    </p>
                </div>

                <div className={styles.grid}>
                    {team.map((member, index) => (
                        <div
                            key={index}
                            className={`${styles.card} reveal`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className={styles.avatar}>
                                <span>{member.name.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                            
                            <h3 className={styles.name}>{member.name}</h3>
                            <p className={styles.role}>{member.role}</p>
                            <p className={styles.bio}>{member.bio}</p>
                            
                            <div className={styles.links}>
                                {member.links.github && member.links.github !== '#' && (
                                    <a href={member.links.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                                        <Github size={18} />
                                    </a>
                                )}
                                {member.links.linkedin && member.links.linkedin !== '#' && (
                                    <a href={member.links.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                                        <Linkedin size={18} />
                                    </a>
                                )}
                                {member.links.email && (
                                    <a href={`mailto:${member.links.email}`} aria-label="Email">
                                        <Mail size={18} />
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

export default Team;
