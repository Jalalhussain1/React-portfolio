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

const HIGHLIGHTS = [
    {
        icon: <FaGraduationCap className='text-accent text-lg' />,
        title: 'Education',
        value: 'BS Computer Science',
        detail: 'University of Agriculture, Peshawar (2020–2024)',
    },
    {
        icon: <FaCode className='text-accent text-lg' />,
        title: 'Experience',
        value: '2+ Years Production',
        detail: 'TGS & Kalam 4 Solutions',
    },
    {
        icon: <FaUsers className='text-accent text-lg' />,
        title: 'Collaboration',
        value: 'Agile & Cross-Team',
        detail: 'Code Reviews, UI/UX & API Sync',
    },
    {
        icon: <FaLightbulb className='text-accent text-lg' />,
        title: 'Engineering Focus',
        value: 'Clean Architecture',
        detail: 'Reusable Components & Performance',
    },
];

function About() {
    return (
        <section id="about" className='w-full py-20 sm:py-24 relative'>
            <div className='max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10'>
                {/* Heading Section */}
                <div className='text-center mb-12 sm:mb-16 animate-fade-in-up'>
                    <span className='inline-block text-xs font-mono uppercase tracking-widest text-accent mb-2'>
                        Background
                    </span>
                    <h2 className='font-display text-3xl sm:text-5xl font-bold text-white mb-4'>
                        About <span className='text-accent'>Me</span>
                    </h2>
                    <p className='text-base sm:text-lg text-gray-400 max-w-2xl mx-auto'>
                        BS Computer Science graduate crafting responsive web and mobile products with clean architecture
                    </p>
                </div>

                {/* Bento Grid */}
                <div className='grid lg:grid-cols-12 gap-6 items-start'>
                    {/* Left Column */}
                    <div className='lg:col-span-7 space-y-6 animate-fade-in-left'>
                        {/* Bio Bento Card */}
                        <div className='bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-accent/40 transition-colors duration-300 space-y-4'>
                            <h3 className='font-display text-xl sm:text-2xl font-bold text-white'>
                                Who I Am
                            </h3>
                            <p className='text-sm sm:text-base leading-relaxed text-gray-300'>
                                I&apos;m a BS Computer Science graduate from the University of Agriculture, Peshawar (2020–2024) with 2+ years of hands-on experience building production frontend and full-stack web applications.
                            </p>
                            <p className='text-sm sm:text-base leading-relaxed text-gray-300'>
                                I specialize in creating intuitive user interfaces using React, React Native, TypeScript, Material UI, and Tailwind CSS, paired with reliable REST API integrations, Node.js, Express.js, and PostgreSQL.
                            </p>
                        </div>

                        {/* Highlight Bento Tiles */}
                        <div className='grid sm:grid-cols-2 gap-4'>
                            {HIGHLIGHTS.map((item) => (
                                <div
                                    key={item.title}
                                    className='bg-white/[0.03] backdrop-blur-md rounded-2xl p-5 border border-white/10 hover:border-accent/50 hover-lift hover:shadow-[0_12px_36px_-14px_rgb(var(--accent)/0.28)]'
                                >
                                    <div className='flex items-center gap-3 mb-2.5'>
                                        <div className='w-9 h-9 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center'>
                                            {item.icon}
                                        </div>
                                        <span className='text-xs font-mono uppercase tracking-wider text-gray-400'>
                                            {item.title}
                                        </span>
                                    </div>
                                    <h4 className='text-base font-semibold text-white'>{item.value}</h4>
                                    <p className='text-xs sm:text-sm text-gray-400 mt-1'>{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className='lg:col-span-5 space-y-6 animate-fade-in-right'>
                        {COMPETENCY_GROUPS.map((group) => (
                            <div
                                key={group.title}
                                className='bg-white/[0.03] backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-accent/40 transition-colors duration-300 space-y-3.5'
                            >
                                <h4 className='font-display text-base sm:text-lg font-semibold text-white'>
                                    {group.title}
                                </h4>
                                <div className='grid grid-cols-1 gap-2'>
                                    {group.items.map((item) => (
                                        <div
                                            key={item.name}
                                            className='flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]'
                                        >
                                            <span className='text-gray-200 text-sm font-medium'>{item.name}</span>
                                            <span className='text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/25'>
                                                {item.tag}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <div className='bg-white/[0.03] backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/10'>
                            <h4 className='font-display text-base sm:text-lg font-semibold text-white mb-3'>
                                What Drives Me
                            </h4>
                            <ul className='space-y-2.5'>
                                {[
                                    'Delivering pixel-perfect, accessible, and responsive interfaces',
                                    'Writing maintainable, reusable component architecture',
                                    'Collaborating closely with backend engineers and designers',
                                ].map((quality) => (
                                    <li key={quality} className='flex items-start gap-2.5 text-sm text-gray-300'>
                                        <span className='w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0'></span>
                                        <span>{quality}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
