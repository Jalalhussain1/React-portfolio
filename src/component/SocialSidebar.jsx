import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { BsFillPersonLinesFill } from 'react-icons/bs';

const SOCIAL_LINKS = [
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/jalal-hussain-9b13262b1/',
        icon: <FaLinkedin size={19} />,
        external: true,
    },
    {
        label: 'GitHub',
        href: 'https://github.com/Jalalhussain1',
        icon: <FaGithub size={19} />,
        external: true,
    },
    {
        label: 'Email',
        href: 'mailto:hussainjalalcs@gmail.com',
        icon: <HiOutlineMail size={20} />,
        external: false,
    },
    {
        label: 'Resume',
        href: '/Jalal_Hussain_Resume.pdf',
        icon: <BsFillPersonLinesFill size={18} />,
        download: 'Jalal_Hussain_Resume.pdf',
    },
];

function SocialSidebar() {
    return (
        <div className='hidden xl:flex fixed flex-col top-[36%] left-4 space-y-3 z-40'>
            {SOCIAL_LINKS.map((item) => (
                <div key={item.label} className='group relative'>
                    <a
                        href={item.href}
                        download={item.download}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        aria-label={item.label}
                        className='flex items-center justify-center w-11 h-11 rounded-xl bg-[#0b1120]/85 backdrop-blur-md border border-white/10 text-gray-300 hover:text-accent hover:border-accent/60 hover:shadow-[0_0_20px_rgb(var(--accent)/0.25)] transition-all duration-200'
                    >
                        {item.icon}
                    </a>
                    <span className='pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 bg-[#0b1120] border border-white/10 text-gray-100 px-2.5 py-1 rounded-lg text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-xl'>
                        {item.label}
                    </span>
                </div>
            ))}
        </div>
    );
}

export default SocialSidebar;
