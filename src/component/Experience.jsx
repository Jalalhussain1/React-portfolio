import React from 'react';
import { FaBriefcase, FaBuilding, FaCheckCircle } from 'react-icons/fa';

function Experience() {
    const experiences = [
        {
            role: "Software Developer",
            company: "Kalam 4 Solutions",
            duration: "1 Year",
            summary: null,
            responsibilities: [
                "Developed and maintained responsive web applications using modern web technologies.",
                "Built user-friendly and responsive interfaces with a focus on performance and usability.",
                "Integrated REST APIs and implemented dynamic frontend functionality.",
                "Collaborated with designers and backend developers to deliver high-quality web applications.",
                "Fixed bugs, optimized application performance, and ensured cross-browser compatibility."
            ]
        },
        {
            role: "Frontend Developer",
            company: "TransGlobal Services",
            duration: "1 Year",
            summary: "Worked on the HRMS (Human Resource Management System) and mobile application projects.",
            responsibilities: [
                "Developed responsive and interactive user interfaces using modern frontend technologies.",
                "Integrated REST APIs with web and mobile applications to ensure smooth data communication.",
                "Worked closely with backend developers to implement new features and improve existing functionality.",
                "Built reusable UI components and maintained clean, scalable, and maintainable code.",
                "Fixed UI issues, improved application performance, and enhanced the overall user experience.",
                "Participated in testing, debugging, and deployment to ensure stable and reliable releases."
            ]
        }
    ];

    return (
        <div id="experience" className='w-full min-h-screen text-white pt-[80px] relative overflow-hidden'>
            <div className='absolute inset-0 opacity-5'>
                <div className='absolute top-20 left-20 w-96 h-96 bg-[#0ef] rounded-full mix-blend-multiply filter blur-xl animate-pulse'></div>
                <div className='absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000'></div>
            </div>

            <div className='max-w-[1200px] mx-auto p-4 sm:p-8 relative z-10'>
                <div className='text-center mb-12 sm:mb-16 animate-fade-in-up'>
                    <h2 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4'>
                        Work <span className='text-[#0ef]'>Experience</span>
                    </h2>
                    <div className='w-20 sm:w-24 h-1 bg-[#0ef] mx-auto rounded-full mb-4 sm:mb-6'></div>
                    <p className='text-base sm:text-xl text-white max-w-2xl mx-auto px-4'>
                        My professional journey building web and mobile applications
                    </p>
                </div>

                <div className='relative space-y-8 sm:space-y-10'>
                    <div className='hidden sm:block absolute left-6 top-0 bottom-0 w-0.5 bg-[#0ef]/30'></div>

                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className='relative sm:pl-16 animate-fade-in-up'
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            <div className='hidden sm:flex absolute left-3.5 top-8 w-5 h-5 bg-[#0ef] rounded-full border-4 border-black shadow-[0_0_15px_rgba(0,238,255,0.6)] z-10'></div>

                            <div className='bg-transparent rounded-xl p-5 sm:p-8 border border-[#0ef]/30 hover:border-[#0ef] transition-all duration-300 shadow-[0_0_20px_rgba(0,238,255,0.3)] hover:shadow-[0_0_30px_rgba(0,238,255,0.5)]'>
                                <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-5'>
                                    <div>
                                        <div className='flex items-center gap-2 mb-2'>
                                            <FaBriefcase className='text-[#0ef] text-lg sm:text-xl' />
                                            <h3 className='text-xl sm:text-2xl font-bold text-white'>{exp.role}</h3>
                                        </div>
                                        <div className='flex items-center gap-2 text-[#0ef]'>
                                            <FaBuilding className='text-sm sm:text-base' />
                                            <span className='text-base sm:text-lg font-semibold'>{exp.company}</span>
                                        </div>
                                    </div>
                                    <span className='inline-flex self-start px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0ef]/10 text-[#0ef] text-sm sm:text-base font-semibold rounded-full border border-[#0ef]/40'>
                                        {exp.duration}
                                    </span>
                                </div>

                                {exp.summary && (
                                    <p className='text-white text-sm sm:text-base mb-4 sm:mb-5 leading-relaxed'>
                                        {exp.summary}
                                    </p>
                                )}

                                <div>
                                    <h4 className='text-sm sm:text-base font-semibold text-[#0ef] mb-3'>
                                        Key Responsibilities
                                    </h4>
                                    <ul className='space-y-2.5 sm:space-y-3'>
                                        {exp.responsibilities.map((item, itemIndex) => (
                                            <li key={itemIndex} className='flex items-start gap-3'>
                                                <FaCheckCircle className='text-[#0ef] mt-1 flex-shrink-0 text-sm sm:text-base' />
                                                <span className='text-white text-sm sm:text-base leading-relaxed'>
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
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
