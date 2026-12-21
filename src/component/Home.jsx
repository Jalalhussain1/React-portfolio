import { FaGithub, FaLinkedin, FaArrowDown, FaRocket, FaDownload } from 'react-icons/fa';
import Button from './Button';
import ProfileImg from '../assets/profile.jpg';

const CORE_STACK = ['React', 'React Native', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'];

function Home() {
    return (
        <section id="home" className='w-full min-h-screen relative overflow-hidden flex items-center'>
            {/* Subtle Ambient Aura */}
            <div className='pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-accent/10 blur-[120px]'></div>

            {/* Main Content */}
            <div className='max-w-[1200px] mx-auto px-4 sm:px-6 w-full relative z-10 pt-24 pb-16 sm:pt-28 sm:pb-20'>
                <div className='grid lg:grid-cols-12 gap-10 lg:gap-12 items-center'>
                    {/* Left Content */}
                    <div className='lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1 animate-fade-in-left'>
                        {/* Availability Badge */}
                        <div className='flex justify-center lg:justify-start'>
                            <span className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white/[0.04] text-gray-200 border border-white/10'>
                                <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse'></span>
                                Available for Remote &amp; Full-Time Roles
                            </span>
                        </div>

                        <div className='space-y-3 sm:space-y-4'>
                            <h1 className='font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.08]'>
                                Hi, I&apos;m <span className='text-accent'>Jalal Hussain</span>
                            </h1>
                            <h2 className='font-display text-xl sm:text-2xl md:text-3xl font-semibold text-gray-300'>
                                Frontend &amp; React Native Developer
                            </h2>
                            <p className='text-base sm:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed'>
                                Building fast, scalable web and mobile products with clean UI architecture, REST API integrations, and production-grade TypeScript.
                            </p>
                        </div>

                        {/* Core Stack Pills */}
                        <div className='flex flex-wrap gap-2 justify-center lg:justify-start'>
                            {CORE_STACK.map((tech) => (
                                <span
                                    key={tech}
                                    className='px-3 py-1 text-xs font-mono rounded-lg bg-white/[0.04] text-gray-300 border border-white/10 hover:border-accent/50 hover:text-accent transition-colors duration-200'
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Call to Action Buttons */}
                        <div className='flex flex-col sm:flex-row gap-3.5 pt-2 justify-center lg:justify-start'>
                            <Button
                                size="lg"
                                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                <span>View My Work</span>
                                <FaArrowDown className='text-xs sm:text-sm' />
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                <span>Get In Touch</span>
                                <FaRocket className='text-xs sm:text-sm' />
                            </Button>
                            <Button
                                variant="dark"
                                size="lg"
                                href="/Jalal_Hussain_Resume.pdf"
                                download="Jalal_Hussain_Resume.pdf"
                            >
                                <FaDownload className='text-xs sm:text-sm' />
                                <span>Resume</span>
                            </Button>
                        </div>

                        {/* Stats + Social Row */}
                        <div className='pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6'>
                            <div className='grid grid-cols-3 gap-6 sm:gap-8'>
                                <div>
                                    <div className='font-display text-2xl sm:text-3xl font-bold text-white'>
                                        2<span className='text-accent'>+</span>
                                    </div>
                                    <div className='text-xs sm:text-sm text-gray-400'>Years Exp.</div>
                                </div>
                                <div>
                                    <div className='font-display text-2xl sm:text-3xl font-bold text-white'>
                                        10<span className='text-accent'>+</span>
                                    </div>
                                    <div className='text-xs sm:text-sm text-gray-400'>Projects</div>
                                </div>
                                <div>
                                    <div className='font-display text-2xl sm:text-3xl font-bold text-white'>
                                        Web <span className='text-accent'>&amp;</span> App
                                    </div>
                                    <div className='text-xs sm:text-sm text-gray-400'>Production</div>
                                </div>
                            </div>

                            <div className='flex justify-center lg:justify-end gap-3'>
                                <a
                                    href="https://github.com/Jalalhussain1"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub Profile"
                                    className='w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-gray-300 hover:text-accent hover:border-accent/60 transition-all duration-200'
                                >
                                    <FaGithub className='text-lg' />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/jalal-hussain-9b13262b1/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn Profile"
                                    className='w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-gray-300 hover:text-accent hover:border-accent/60 transition-all duration-200'
                                >
                                    <FaLinkedin className='text-lg' />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Executive Profile Frame + Compact Code Card */}
                    <div className='lg:col-span-5 order-1 lg:order-2 flex flex-col items-center space-y-5 animate-fade-in-right'>
                        <div className='relative group w-60 sm:w-72 md:w-80 animate-float-gentle'>
                            {/* Soft rotating outer glow */}
                            <div className='absolute -inset-2 rounded-[28px] bg-accent/20 blur-2xl opacity-60 group-hover:opacity-90 transition-opacity duration-500'></div>

                            {/* Continuously rotating accent border ring */}
                            <div className='relative p-[3px] rounded-3xl overflow-hidden shadow-2xl'>
                                <div
                                    className='pointer-events-none absolute -inset-[55%] animate-spin-slow'
                                    style={{
                                        background:
                                            'conic-gradient(from 0deg, transparent 0%, rgb(var(--accent)) 20%, transparent 45%, rgb(var(--accent) / 0.7) 70%, transparent 100%)',
                                    }}
                                ></div>

                                <div className='relative rounded-[21px] overflow-hidden bg-[#0b1120] p-2'>
                                    <div className='relative aspect-[4/4] rounded-2xl overflow-hidden'>
                                        <img
                                            src={ProfileImg}
                                            alt='Jalal Hussain — Frontend & React Native Developer'
                                            className='w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500'
                                        />
                                        <div className='absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060913]/85 to-transparent'></div>
                                        <div className='absolute bottom-3 left-3 right-3 flex items-center justify-between'>
                                            <span className='px-2.5 py-1 rounded-lg bg-[#060913]/80 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white'>
                                                BS Computer Science
                                            </span>
                                            <span className='px-2.5 py-1 rounded-lg bg-accent text-accentContrast text-[11px] font-bold'>
                                                2+ Yrs Exp
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Compact Code Card */}
                        <div className='w-full max-w-sm bg-white/[0.03] backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-xl'>
                            <div className='flex items-center space-x-1.5 mb-2.5'>
                                <span className='w-2.5 h-2.5 bg-red-500/80 rounded-full'></span>
                                <span className='w-2.5 h-2.5 bg-yellow-500/80 rounded-full'></span>
                                <span className='w-2.5 h-2.5 bg-emerald-500/80 rounded-full'></span>
                                <span className='text-[11px] text-gray-500 font-mono ml-2'>developer.config.ts</span>
                            </div>
                            <div className='space-y-1 text-xs font-mono leading-relaxed'>
                                <div className='text-accent'>const profile = {`{`}</div>
                                <div className='text-gray-300 pl-4'>
                                    role: <span className='text-accent'>&apos;Frontend &amp; Mobile&apos;</span>,
                                </div>
                                <div className='text-gray-300 pl-4'>
                                    focus: <span className='text-accent'>&apos;React, RN &amp; TypeScript&apos;</span>,
                                </div>
                                <div className='text-gray-300 pl-4'>
                                    openToWork: <span className='text-emerald-400'>true</span>
                                </div>
                                <div className='text-accent'>{`}`};</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Home;
