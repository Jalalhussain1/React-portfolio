import { FaBriefcase, FaBuilding, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';

function Experience() {
    const experiences = [
        {
            role: 'HRMS Frontend Developer',
            company: 'TransGlobal Services (TGS)',
            duration: '06/2025 – Present',
            location: 'Lahore, Pakistan',
            summary:
                'Leading frontend development across the Human Resource Management System (HRMS) web and cross-platform mobile applications.',
            responsibilities: [
                'Developed and maintained responsive, interactive interfaces for HRMS Web (React, TypeScript, MUI) and Mobile (React Native).',
                'Implemented reusable UI component architecture to improve maintainability and development speed.',
                'Integrated REST APIs for Employee Management, Department, Designation, Leave Management, and Attendance Check-in/Check-out.',
                'Collaborated closely with backend engineers to ensure smooth data flow, debugging, and stable production releases.',
            ],
            technologies: ['React', 'React Native', 'TypeScript', 'MUI', 'Axios', 'REST APIs'],
        },
        {
            role: 'Software Engineer',
            company: 'Kalam 4 Solutions',
            duration: '07/2024 – 04/2025',
            location: 'Islamabad, Pakistan',
            summary:
                'Built high-performance web applications and full-stack integrations in a microservices-based engineering environment.',
            responsibilities: [
                'Developed high-performance frontends with React.js, JavaScript, TypeScript, Material UI, and CSS/SCSS.',
                'Collaborated with designers using Figma to deliver pixel-perfect, responsive UI components.',
                'Streamlined application state management and built/integrated RESTful APIs using Node.js, Express.js, and PostgreSQL.',
                'Participated in code reviews and refactoring to reduce frontend bugs and uphold clean coding standards.',
            ],
            technologies: ['React.js', 'TypeScript', 'Material UI', 'Node.js', 'Express.js', 'PostgreSQL', 'Figma'],
        },
    ];

    return (
        <section id="experience" className='w-full py-20 sm:py-24 text-white relative'>
            <div className='max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10'>
                <div className='text-center mb-12 sm:mb-16 animate-fade-in-up'>
                    <span className='inline-block text-xs font-mono uppercase tracking-widest text-accent mb-2'>
                        Career Timeline
                    </span>
                    <h2 className='font-display text-3xl sm:text-5xl font-bold text-white mb-4'>
                        Work <span className='text-accent'>Experience</span>
                    </h2>
                    <p className='text-base sm:text-lg text-gray-400 max-w-2xl mx-auto'>
                        My professional journey building production web and mobile applications
                    </p>
                </div>

                <div className='relative space-y-8'>
                    <div className='hidden sm:block absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-white/15 to-transparent'></div>

                    {experiences.map((exp, index) => (
                        <div
                            key={exp.company}
                            className='relative sm:pl-16 animate-fade-in-up'
                            style={{ animationDelay: `${index * 0.12}s` }}
                        >
                            <div className='hidden sm:flex absolute left-[15px] top-7 w-[19px] h-[19px] bg-[#060913] rounded-full border-2 border-accent items-center justify-center shadow-[0_0_12px_rgb(var(--accent)/0.5)] z-10'>
                                <span className='w-2 h-2 rounded-full bg-accent'></span>
                            </div>

                            <div className='bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-accent/50 transition-all duration-300 hover:shadow-[0_12px_36px_-14px_rgb(var(--accent)/0.25)]'>
                                <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4'>
                                    <div>
                                        <div className='flex items-center gap-2.5 mb-1.5'>
                                            <FaBriefcase className='text-accent text-base' />
                                            <h3 className='font-display text-xl sm:text-2xl font-bold text-white'>{exp.role}</h3>
                                        </div>
                                        <div className='flex flex-wrap items-center gap-x-4 gap-y-1 text-sm'>
                                            <span className='flex items-center gap-1.5 text-accent font-semibold'>
                                                <FaBuilding className='text-xs' />
                                                {exp.company}
                                            </span>
                                            <span className='flex items-center gap-1.5 text-gray-400 text-xs sm:text-sm'>
                                                <FaMapMarkerAlt className='text-accent/80' />
                                                {exp.location}
                                            </span>
                                        </div>
                                    </div>
                                    <span className='inline-flex self-start px-3.5 py-1 bg-accent/10 text-accent text-xs font-mono font-semibold rounded-full border border-accent/30 whitespace-nowrap'>
                                        {exp.duration}
                                    </span>
                                </div>

                                {exp.summary && (
                                    <p className='text-gray-300 text-sm sm:text-base mb-5 leading-relaxed'>
                                        {exp.summary}
                                    </p>
                                )}

                                <div className='mb-5'>
                                    <h4 className='text-xs font-mono uppercase tracking-wider text-accent mb-3'>
                                        Key Responsibilities &amp; Impact
                                    </h4>
                                    <ul className='space-y-2.5'>
                                        {exp.responsibilities.map((item) => (
                                            <li key={item} className='flex items-start gap-3'>
                                                <FaCheckCircle className='text-accent mt-1 flex-shrink-0 text-xs sm:text-sm' />
                                                <span className='text-gray-300 text-sm sm:text-base leading-relaxed'>
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className='flex flex-wrap gap-2 pt-4 border-t border-white/10'>
                                    {exp.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className='px-2.5 py-1 text-xs font-mono rounded-lg bg-white/[0.04] text-gray-300 border border-white/10'
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;
