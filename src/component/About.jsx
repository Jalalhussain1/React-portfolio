import { FaGraduationCap, FaCode, FaUsers, FaLightbulb } from 'react-icons/fa';

const COMPETENCY_GROUPS = [
    {
        title: 'Frontend & Mobile Development',
        items: [
            { name: 'React.js', tag: 'Core' },
            { name: 'React Native', tag: 'Production' },
            { name: 'TypeScript', tag: 'Production' },
            { name: 'JavaScript (ES6+)', tag: 'Core' },
            { name: 'Tailwind CSS & MUI', tag: 'Core' },
            { name: 'HTML5 / CSS3 / SCSS', tag: 'Core' },
        ],
    },
    {
        title: 'Backend & Databases',
        items: [
            { name: 'Node.js', tag: 'Production' },
            { name: 'Express.js', tag: 'Production' },
            { name: 'PostgreSQL', tag: 'Production' },
            { name: 'RESTful APIs', tag: 'Core' },
            { name: 'MongoDB & MySQL', tag: 'Familiar' },
        ],
    },
];

function About() {
    return (
        <div id="about" className='w-full min-h-screen text-gray-300 pt-[80px] relative overflow-hidden'>
            {/* Background Pattern */}
            <div className='absolute inset-0 opacity-5'>
                <div className='absolute top-40 right-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse'></div>
                <div className='absolute bottom-20 left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000'></div>
            </div>

            {/* Container */}
            <div className='max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-16 relative z-10'>
                {/* Heading Section */}
                <div className='text-center mb-12 sm:mb-16 animate-fade-in-up'>
                    <h2 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4'>
                        About <span className='text-accent'>Me</span>
                    </h2>
                    <div className='w-20 sm:w-24 h-1 bg-accent mx-auto rounded-full'></div>
                    <p className='text-base sm:text-xl text-gray-200 mt-4 sm:mt-6 max-w-2xl mx-auto px-4'>
                        BS Computer Science graduate crafting responsive web and mobile products with clean architecture
                    </p>
                </div>

                {/* Main Content Section */}
                <div className='grid lg:grid-cols-2 gap-8 lg:gap-12 items-start'>
                    {/* Left Content - Personal Info */}
                    <div className='space-y-6 sm:space-y-8 animate-fade-in-left'>
                        <div className='space-y-4 sm:space-y-6'>
                            <h3 className='text-2xl sm:text-3xl font-bold text-white'>
                                Who I Am
                            </h3>
                            <p className='text-base sm:text-lg leading-relaxed text-gray-200'>
                                I&apos;m a BS Computer Science graduate from the University of Agriculture, Peshawar (2020–2024) with 2+ years of hands-on experience building production frontend and full-stack web applications.
                            </p>
                            <p className='text-base sm:text-lg leading-relaxed text-gray-200'>
                                I specialize in creating intuitive user interfaces using React, React Native, TypeScript, and Material UI / Tailwind CSS, paired with reliable REST API integrations, Node.js, Express.js, and PostgreSQL.
                            </p>
                        </div>

                        {/* Key Highlights */}
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6'>
                            <div className='bg-black/40 rounded-lg p-4 sm:p-6 hover-lift border border-accent/30 hover:border-accent transition-all duration-300 shadow-[0_0_20px_rgb(var(--accent)/0.2)] hover:shadow-[0_0_30px_rgb(var(--accent)/0.4)]'>
                                <div className='flex items-center space-x-3 mb-2'>
                                    <FaGraduationCap className='text-accent text-xl sm:text-2xl' />
                                    <h4 className='text-lg sm:text-xl font-semibold text-white'>Education</h4>
                                </div>
                                <p className='text-gray-200 text-sm sm:text-base font-medium'>BS Computer Science</p>
                                <p className='text-gray-400 text-xs sm:text-sm mt-1'>University of Agriculture, Peshawar (2020–2024)</p>
                            </div>

                            <div className='bg-black/40 rounded-lg p-4 sm:p-6 hover-lift border border-accent/30 hover:border-accent transition-all duration-300 shadow-[0_0_20px_rgb(var(--accent)/0.2)] hover:shadow-[0_0_30px_rgb(var(--accent)/0.4)]'>
                                <div className='flex items-center space-x-3 mb-2'>
                                    <FaCode className='text-accent text-xl sm:text-2xl' />
                                    <h4 className='text-lg sm:text-xl font-semibold text-white'>Experience</h4>
                                </div>
                                <p className='text-gray-200 text-sm sm:text-base font-medium'>2+ Years Production</p>
                                <p className='text-gray-400 text-xs sm:text-sm mt-1'>TGS &amp; Kalam 4 Solutions</p>
                            </div>

                            <div className='bg-black/40 rounded-lg p-4 sm:p-6 hover-lift border border-accent/30 hover:border-accent transition-all duration-300 shadow-[0_0_20px_rgb(var(--accent)/0.2)] hover:shadow-[0_0_30px_rgb(var(--accent)/0.4)]'>
                                <div className='flex items-center space-x-3 mb-2'>
                                    <FaUsers className='text-accent text-xl sm:text-2xl' />
                                    <h4 className='text-lg sm:text-xl font-semibold text-white'>Collaboration</h4>
                                </div>
                                <p className='text-gray-200 text-sm sm:text-base font-medium'>Agile &amp; Cross-Team</p>
                                <p className='text-gray-400 text-xs sm:text-sm mt-1'>Code Reviews, UI/UX &amp; API Sync</p>
                            </div>

                            <div className='bg-black/40 rounded-lg p-4 sm:p-6 hover-lift border border-accent/30 hover:border-accent transition-all duration-300 shadow-[0_0_20px_rgb(var(--accent)/0.2)] hover:shadow-[0_0_30px_rgb(var(--accent)/0.4)]'>
                                <div className='flex items-center space-x-3 mb-2'>
                                    <FaLightbulb className='text-accent text-xl sm:text-2xl' />
                                    <h4 className='text-lg sm:text-xl font-semibold text-white'>Focus</h4>
                                </div>
                                <p className='text-gray-200 text-sm sm:text-base font-medium'>Clean &amp; Scalable Code</p>
                                <p className='text-gray-400 text-xs sm:text-sm mt-1'>Reusable Components &amp; Speed</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Technical Expertise */}
                    <div className='space-y-6 sm:space-y-8 animate-fade-in-right'>
                        <div className='space-y-5 sm:space-y-6'>
                            <h3 className='text-2xl sm:text-3xl font-bold text-white'>
                                Core Competencies
                            </h3>

                            {COMPETENCY_GROUPS.map((group) => (
                                <div
                                    key={group.title}
                                    className='bg-black/40 rounded-xl p-5 border border-accent/30 shadow-[0_0_20px_rgb(var(--accent)/0.2)] space-y-3'
                                >
                                    <h4 className='text-lg sm:text-xl font-semibold text-accent'>
                                        {group.title}
                                    </h4>
                                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
                                        {group.items.map((item) => (
                                            <div
                                                key={item.name}
                                                className='flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 border border-accent/20'
                                            >
                                                <span className='text-white text-sm font-medium'>{item.name}</span>
                                                <span className='text-[11px] font-semibold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30'>
                                                    {item.tag}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Personal Qualities */}
                        <div className='bg-black/40 rounded-xl p-5 sm:p-6 border border-accent/30 shadow-[0_0_20px_rgb(var(--accent)/0.2)]'>
                            <h4 className='text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4'>What Drives Me</h4>
                            <div className='space-y-2.5 sm:space-y-3'>
                                {[
                                    'Delivering pixel-perfect, accessible, and responsive interfaces',
                                    'Writing maintainable, reusable component architecture',
                                    'Collaborating closely with backend engineers and designers',
                                    'Continuous learning across modern web & cloud tooling',
                                ].map((quality) => (
                                    <div key={quality} className='flex items-center space-x-3'>
                                        <div className='w-2 h-2 bg-accent rounded-full flex-shrink-0'></div>
                                        <span className='text-gray-200 text-sm sm:text-base'>{quality}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
