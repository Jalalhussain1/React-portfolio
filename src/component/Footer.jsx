import { FaArrowUp, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

const FOOTER_LINKS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'contact', label: 'Contact' },
];

function Footer() {
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className='w-full border-t border-white/10 bg-[#060913]/90 backdrop-blur-md text-gray-400 relative z-10'>
            <div className='max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10'>
                <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
                    {/* Brand */}
                    <div className='text-center md:text-left'>
                        <div className='flex items-center justify-center md:justify-start gap-2.5 mb-1.5'>
                            <div className='w-8 h-8 bg-accent rounded-lg flex items-center justify-center'>
                                <span className='text-accentContrast font-display font-bold text-xs'>JH</span>
                            </div>
                            <span className='font-display text-base font-bold text-white'>Jalal Hussain</span>
                        </div>
                        <p className='text-xs sm:text-sm text-gray-400'>
                            Frontend &amp; React Native Developer • Available for Remote &amp; Full-Time Roles
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className='flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm'>
                        {FOOTER_LINKS.map((link) => (
                            <button
                                key={link.id}
                                type="button"
                                onClick={() => scrollTo(link.id)}
                                className='text-gray-400 hover:text-accent transition-colors'
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    {/* Social & Back to Top */}
                    <div className='flex items-center gap-2.5'>
                        <a
                            href="https://github.com/Jalalhussain1"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className='w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-gray-300 hover:text-accent hover:border-accent/50 transition-colors'
                        >
                            <FaGithub />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/jalal-hussain-9b13262b1/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className='w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-gray-300 hover:text-accent hover:border-accent/50 transition-colors'
                        >
                            <FaLinkedin />
                        </a>
                        <a
                            href="mailto:hussainjalalcs@gmail.com"
                            aria-label="Email"
                            className='w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-gray-300 hover:text-accent hover:border-accent/50 transition-colors'
                        >
                            <FaEnvelope />
                        </a>
                        <button
                            type="button"
                            onClick={() => scrollTo('home')}
                            aria-label="Back to top"
                            title="Back to top"
                            className='w-9 h-9 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent hover:bg-accent hover:text-accentContrast transition-colors'
                        >
                            <FaArrowUp />
                        </button>
                    </div>
                </div>

                <div className='mt-6 pt-6 border-t border-white/10 text-center text-xs text-gray-500'>
                    &copy; {new Date().getFullYear()} Jalal Hussain. Built with React, Tailwind CSS &amp; Vite.
                </div>
            </div>
        </footer>
    );
}

export default Footer;
