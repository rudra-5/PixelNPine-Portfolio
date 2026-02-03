import { Mail, Github, Linkedin, MapPin } from 'lucide-react';
import styles from './Contact.module.css';

const teamEmails = [
    { name: 'Rudra Lakhani', email: 'rudra@pixelnpine.com' },
    { name: 'Usman Farooq', email: 'usman@pixelnpine.com' },
    { name: 'Hammad Durrani', email: 'hammad@pixelnpine.com' }
];

const Contact = () => {
    const currentYear = new Date().getFullYear();

    return (
        <section id="contact" className={styles.contact}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.header}>
                        <h2 className="reveal">Get In Touch</h2>
                        <p className="reveal">
                            Interested in working together? Reach out to any of us.
                        </p>
                    </div>

                    <div className={`${styles.emails} reveal`}>
                        {teamEmails.map((member, index) => (
                            <a key={index} href={`mailto:${member.email}`} className={styles.emailCard}>
                                <span className={styles.emailName}>{member.name}</span>
                                <span className={styles.emailAddress}>
                                    <Mail size={16} />
                                    {member.email}
                                </span>
                            </a>
                        ))}
                    </div>

                    <div className={`${styles.details} reveal`}>
                        <div className={styles.location}>
                            <MapPin size={20} />
                            <span>Dubai, UAE</span>
                        </div>
                    </div>

                    <div className={`${styles.social} reveal`}>
                        <a href="https://github.com/pixelnpine" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <Github size={22} />
                        </a>
                        <a href="https://linkedin.com/company/pixelnpine" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <Linkedin size={22} />
                        </a>
                    </div>
                </div>

                <div className={styles.footer}>
                    <p>&copy; {currentYear} PixelNPine. All rights reserved.</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
