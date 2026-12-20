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
        <div id="experience" className='w-full min-h-screen text-white pt-[80px] relative overflow-hidden'>
            <div className='absolute inset-0 opacity-5'>
                <div className='absolute top-20 left-20 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-xl animate-pulse'></div>
                <div className='absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000'></div>
            </div>

            <div className='max-w-[1200px] mx-auto p-4 sm:p-8 relative z-10'>
                <div className='text-center mb-12 sm:mb-16 animate-fade-in-up'>
                    <h2 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4'>
                        Work <span className='text-accent'>Experience</span>
                    </h2>
                    <div className='w-20 sm:w-24 h-1 bg-accent mx-auto rounded-full mb-4 sm:mb-6'></div>
                    <p className='text-base sm:text-xl text-gray-200 max-w-2xl mx-auto px-4'>
                        My professional journey building production web and mobile applications
                    </p>
                </div>

                <div className='relative space-y-8 sm:space-y-10'>
                    <div className='hidden sm:block absolute left-6 top-0 bottom-0 w-0.5 bg-accent/30'></div>

                    {experiences.map((exp, index) => (
                        <div
                            key={exp.company}
                            className='relative sm:pl-16 animate-fade-in-up'
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            <div className='hidden sm:flex absolute left-3.5 top-8 w-5 h-5 bg-accent rounded-full border-4 border-black shadow-[0_0_15px_rgb(var(--accent)/0.6)] z-10'></div>

                            <div className='bg-black/40 rounded-xl p-5 sm:p-8 border border-accent/30 hover:border-accent transition-all duration-300 shadow-[0_0_20px_rgb(var(--accent)/0.2)] hover:shadow-[0_0_30px_rgb(var(--accent)/0.45)]'>
                                <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-5'>
                                    <div>
                                        <div className='flex items-center gap-2 mb-1.5'>
                                            <FaBriefcase className='text-accent text-lg sm:text-xl' />
                                            <h3 className='text-xl sm:text-2xl font-bold text-white'>{exp.role}</h3>
                                        </div>
                                        <div className='flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:text-base'>
                                            <span className='flex items-center gap-1.5 text-accent font-semibold'>
                                                <FaBuilding className='text-sm' />
                                                {exp.company}
                                            </span>
                                            <span className='flex items-center gap-1.5 text-gray-300 text-xs sm:text-sm'>
                                                <FaMapMarkerAlt className='text-accent' />
                                                {exp.location}
                                            </span>
                                        </div>
                                    </div>
                                    <span className='inline-flex self-start px-3 sm:px-4 py-1.5 bg-accent/10 text-accent text-xs sm:text-sm font-semibold rounded-full border border-accent/40 whitespace-nowrap'>
                                        {exp.duration}
                                    </span>
                                </div>

                                {exp.summary && (
                                    <p className='text-gray-200 text-sm sm:text-base mb-4 sm:mb-5 leading-relaxed'>
                                        {exp.summary}
                                    </p>
                                )}

                                <div className='mb-5'>
                                    <h4 className='text-sm sm:text-base font-semibold text-accent mb-3'>
                                        Key Responsibilities &amp; Impact
                                    </h4>
                                    <ul className='space-y-2.5'>
                                        {exp.responsibilities.map((item) => (
                                            <li key={item} className='flex items-start gap-3'>
                                                <FaCheckCircle className='text-accent mt-1 flex-shrink-0 text-sm' />
                                                <span className='text-gray-200 text-sm sm:text-base leading-relaxed'>
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className='flex flex-wrap gap-2 pt-3 border-t border-accent/15'>
                                    {exp.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className='px-2.5 py-1 text-xs rounded-full bg-white/5 text-gray-200 border border-accent/25'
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
        </div>
    );
}

export default Experience;
