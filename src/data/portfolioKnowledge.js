export const portfolioProfile = {
    name: 'Jalal Hussain',
    role: 'Frontend Developer',
    education: 'BS Computer Science',
    experienceYears: '2 Years',
    projectsCount: '10+',
    satisfaction: '100%',
    email: 'hussainjalalcs@gmail.com',
    location: 'Available for remote work worldwide',
    responseTime: 'Usually within 24 hours',
    resumeUrl: '/Jalal_Hussain_Resume.pdf',
    resumeFileName: 'Jalal_Hussain_Resume.pdf',
    github: 'https://github.com/Jalalhussain1',
    linkedin: 'https://www.linkedin.com/in/jalal-hussain-9b13262b1/',
    summary:
        "I'm a BS Computer Science graduate with 2 years of hands-on experience in frontend web and mobile development, building responsive interfaces with React, React Native, TypeScript, and integrating REST APIs and backend services.",
};

export const portfolioSkills = {
    frontend: [
        { name: 'HTML', level: 90, aliases: ['html', 'html5'] },
        { name: 'CSS', level: 85, aliases: ['css', 'css3'] },
        { name: 'JavaScript', level: 85, aliases: ['javascript', 'js', 'es6'] },
        { name: 'React', level: 80, aliases: ['react', 'reactjs', 'react.js'] },
        { name: 'React Native', level: 75, aliases: ['react native', 'react-native', 'mobile', 'android', 'ios'] },
        { name: 'TypeScript', level: 75, aliases: ['typescript', 'ts'] },
        { name: 'Tailwind CSS', level: 85, aliases: ['tailwind', 'tailwindcss'] },
        { name: 'MUI', level: 75, aliases: ['mui', 'material ui'] },
        { name: 'Bootstrap', level: 80, aliases: ['bootstrap'] },
        { name: 'Vite', level: 80, aliases: ['vite'] },
    ],
    backend: [
        { name: 'Node.js', level: 80, aliases: ['node', 'nodejs', 'node.js'] },
        { name: 'Express.js', level: 75, aliases: ['express', 'expressjs', 'express.js'] },
        { name: 'PostgreSQL', level: 70, aliases: ['postgres', 'postgresql', 'sql', 'database'] },
        { name: 'REST APIs', level: 85, aliases: ['rest', 'rest api', 'rest apis', 'api', 'apis', 'axios'] },
        { name: 'MongoDB', level: 60, aliases: ['mongodb', 'mongo'], learning: true },
    ],
    toolsAndPractices: [
        { name: 'Git & GitHub', level: 85, aliases: ['git', 'github', 'version control'] },
        { name: 'Agile / Scrum', level: 80, aliases: ['agile', 'scrum', 'team'] },
        { name: 'Responsive Design', level: 90, aliases: ['responsive', 'ui/ux', 'ui', 'ux'] },
        { name: 'Debugging & Testing', level: 80, aliases: ['debugging', 'testing', 'debug', 'test'] },
    ],
    currentlyLearning: ['AWS', 'Docker', 'Next.js', 'GraphQL', 'MongoDB'],
};

export const portfolioExperience = [
    {
        role: 'Software Developer',
        company: 'Kalam 4 Solutions',
        duration: '1 Year',
        summary: 'Developed and maintained responsive web applications with REST API integration and performance optimization.',
        highlights: [
            'Built user-friendly, responsive web interfaces focused on performance and usability.',
            'Integrated REST APIs and implemented dynamic frontend functionality.',
            'Collaborated with designers and backend developers, fixed bugs, and ensured cross-browser compatibility.',
        ],
    },
    {
        role: 'Frontend Developer',
        company: 'TransGlobal Services',
        duration: '1 Year',
        summary: 'Worked on the HRMS (Human Resource Management System) web and mobile application projects.',
        highlights: [
            'Built responsive and interactive UIs for web and mobile apps using React, React Native, and TypeScript.',
            'Integrated REST APIs for Employee Management, Department, Designation, Leave Management, and Attendance (Check-in/Check-out).',
            'Built reusable UI components and participated in testing, debugging, and deployment.',
        ],
    },
];

export const portfolioProjects = [
    {
        title: 'HRMS Web Platform',
        category: 'Web',
        technologies: ['React', 'TypeScript', 'MUI', 'Axios', 'Vite'],
        description:
            'Human Resource Management System web app covering Employee Management, Department, Designation, Leave Management, and Attendance Check-in/Check-out with REST API integration.',
    },
    {
        title: 'HRMS Mobile App',
        category: 'Mobile (Android & iOS)',
        technologies: ['React Native', 'TypeScript', 'React Navigation', 'AsyncStorage'],
        description:
            'Cross-platform HRMS mobile application for employee workflows, leave tracking, and attendance check-in/check-out.',
    },
    {
        title: 'GitHub Repository Search',
        category: 'Frontend',
        technologies: ['JavaScript', 'HTML', 'CSS', 'GitHub API'],
        description: 'Real-time GitHub repository search and explorer built with JavaScript and responsive UI.',
        live: 'https://jalalhussain1.github.io/github-repo-Search/',
        github: 'https://github.com/Jalalhussain1/github-repo-Search',
    },
    {
        title: 'Bootstrap Portfolio',
        category: 'Frontend',
        technologies: ['Bootstrap', 'HTML', 'CSS', 'JavaScript'],
        description: 'Responsive mobile-first portfolio website built with Bootstrap and smooth animations.',
        live: 'https://jalalhussain1.github.io/bootstrap/',
        github: 'https://github.com/Jalalhussain1/bootstrap',
    },
    {
        title: 'JavaScript Stack Application',
        category: 'Full-Stack',
        technologies: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
        description: 'Full-stack JavaScript app featuring user authentication, data management, and responsive UI.',
    },
    {
        title: 'API Integration Project',
        category: 'Frontend',
        technologies: ['JavaScript', 'REST APIs', 'HTML', 'CSS'],
        description: 'Demonstrates RESTful API consumption, data handling, and dynamic content rendering.',
        live: 'https://jalalhussain1.github.io/Api-Calling/',
        github: 'https://github.com/Jalalhussain1/Api-Calling.git',
    },
];

export const quickPrompts = [
    { label: 'Experience', query: 'Tell me about Jalal experience' },
    { label: 'HRMS Project', query: 'Explain the HRMS web and mobile projects' },
    { label: 'Tech Stack', query: 'What are Jalal technical skills?' },
    { label: 'Hire / Contact', query: 'How can I contact or hire Jalal?' },
    { label: 'Resume', query: 'Can I download his resume?' },
];

function normalizeText(input) {
    return input
        .toLowerCase()
        .replace(/[^\w\s.+#/-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function includesAny(text, keywords) {
    return keywords.some((kw) => {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (kw.includes(' ')) {
            return text.includes(kw);
        }
        return new RegExp(`(^|\\s)${escaped}(\\s|$)`, 'i').test(text);
    });
}

function containsAlias(text, alias) {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|[\\s,/(&])${escaped}(?=$|[\\s,/.\\)&])`, 'i').test(text);
}

function findMentionedSkills(text) {
    const allSkills = [
        ...portfolioSkills.frontend,
        ...portfolioSkills.backend,
        ...portfolioSkills.toolsAndPractices,
    ];

    return allSkills.filter((skill) =>
        skill.aliases.some((alias) => containsAlias(text, alias))
    );
}

export function generateAssistantReply(rawQuery) {
    const query = normalizeText(rawQuery);

    if (!query) {
        return {
            text: "Please ask a question about Jalal Hussain's skills, experience, projects, or contact details.",
            actions: [],
        };
    }

    // Greetings
    if (
        includesAny(query, [
            'hi',
            'hello',
            'hey',
            'salam',
            'assalam',
            'aoa',
            'greetings',
            'good morning',
            'good evening',
            'kya hal',
            'kaise ho',
        ]) &&
        query.split(' ').length <= 5
    ) {
        return {
            text: `Hello! I'm Jalal Hussain's Portfolio Assistant. You can ask me about his **2 years of experience**, **HRMS Web & Mobile projects**, **React / React Native / TypeScript skills**, or **how to contact him**.`,
            actions: [
                { label: 'View Projects', type: 'scroll', target: 'work' },
                { label: 'Download Resume', type: 'download', href: portfolioProfile.resumeUrl },
            ],
        };
    }

    // Resume / CV
    if (includesAny(query, ['resume', 'cv', 'download', 'pdf', 'biodata'])) {
        return {
            text: `You can download Jalal Hussain's resume directly using the button below. It summarizes his BS Computer Science education, 2 years of experience at Kalam 4 Solutions & TransGlobal Services, and full tech stack.`,
            actions: [
                { label: 'Download Resume (PDF)', type: 'download', href: portfolioProfile.resumeUrl },
                { label: 'View Experience', type: 'scroll', target: 'experience' },
            ],
        };
    }

    // Contact / Hire / Availability / Remote
    if (
        includesAny(query, [
            'contact',
            'hire',
            'email',
            'mail',
            'reach',
            'remote',
            'available',
            'availability',
            'location',
            'linkedin',
            'github',
            'rabta',
            'kaise',
            'job',
            'freelance',
        ]) &&
        !includesAny(query, ['github repo', 'github repository'])
    ) {
        return {
            text: `Jalal is **available for remote work worldwide** and usually responds **within 24 hours**.\n\n• **Email:** ${portfolioProfile.email}\n• **GitHub:** github.com/Jalalhussain1\n• **LinkedIn:** linkedin.com/in/jalal-hussain-9b13262b1\n\nYou can also send a direct message from the Contact form below.`,
            actions: [
                { label: 'Go to Contact Form', type: 'scroll', target: 'contact' },
                { label: 'Download Resume', type: 'download', href: portfolioProfile.resumeUrl },
            ],
        };
    }

    // HRMS specific
    if (includesAny(query, ['hrms', 'human resource', 'attendance', 'leave management', 'transglobal'])) {
        return {
            text: `At **TransGlobal Services**, Jalal worked as a **Frontend Developer** on both the **HRMS Web Platform** (React, TypeScript, MUI, Axios, Vite) and **HRMS Mobile App** (React Native, TypeScript, React Navigation, AsyncStorage).\n\nHe built responsive UIs and integrated REST APIs for Employee Management, Department, Designation, Leave Management, and Attendance (Check-in/Check-out).`,
            actions: [
                { label: 'See HRMS in Projects', type: 'scroll', target: 'work' },
                { label: 'See Experience', type: 'scroll', target: 'experience' },
            ],
        };
    }

    // Kalam 4 Solutions specific
    if (includesAny(query, ['kalam', 'kalam 4'])) {
        return {
            text: `At **Kalam 4 Solutions** (1 Year), Jalal worked as a **Software Developer**. He built and maintained responsive web applications, integrated REST APIs, collaborated with designers and backend teams, fixed bugs, and optimized cross-browser performance.`,
            actions: [{ label: 'Go to Experience', type: 'scroll', target: 'experience' }],
        };
    }

    // Education / About / Who is Jalal
    if (
        includesAny(query, [
            'who',
            'about',
            'education',
            'degree',
            'university',
            'graduate',
            'bs',
            'computer science',
            'introduce',
            'intro',
            'kaun',
            'kon',
            'jalal',
        ]) &&
        !includesAny(query, ['skill', 'stack', 'project', 'experience', 'work', 'contact'])
    ) {
        return {
            text: `**${portfolioProfile.name}** is a **${portfolioProfile.role}** with a **${portfolioProfile.education}** degree and **${portfolioProfile.experienceYears}** of professional experience (${portfolioProfile.projectsCount} projects completed).\n\n${portfolioProfile.summary}`,
            actions: [
                { label: 'About Section', type: 'scroll', target: 'about' },
                { label: 'View Skills', type: 'scroll', target: 'skills' },
            ],
        };
    }

    // Specific skill query
    const mentionedSkills = findMentionedSkills(query);
    if (
        mentionedSkills.length > 0 &&
        !includesAny(query, ['all skills', 'tech stack', 'technologies', 'skills list'])
    ) {
        const skillLines = mentionedSkills
            .map((s) => `• **${s.name}** — Proficiency: ${s.level}%${s.learning ? ' (Expanding)' : ''}`)
            .join('\n');

        return {
            text: `Yes! Jalal has hands-on experience with:\n\n${skillLines}\n\nHe has applied these across production web/mobile apps (including the HRMS Web & Mobile platforms) and full-stack JavaScript projects.`,
            actions: [
                { label: 'View Full Skills', type: 'scroll', target: 'skills' },
                { label: 'View Projects', type: 'scroll', target: 'work' },
            ],
        };
    }

    // Experience
    if (includesAny(query, ['experience', 'work history', 'company', 'companies', 'career', 'years', 'tajurba'])) {
        return {
            text: `Jalal has **2 years of professional experience**:\n\n1. **Frontend Developer — TransGlobal Services (1 Year):** Built the HRMS Web Platform (React, TypeScript, MUI) and HRMS Mobile App (React Native) with full REST API integration.\n2. **Software Developer — Kalam 4 Solutions (1 Year):** Built responsive web applications, integrated REST APIs, and optimized frontend performance.`,
            actions: [
                { label: 'Go to Experience', type: 'scroll', target: 'experience' },
                { label: 'Download Resume', type: 'download', href: portfolioProfile.resumeUrl },
            ],
        };
    }

    // Projects / Work
    if (includesAny(query, ['project', 'projects', 'work', 'portfolio', 'built', 'build', 'demo', 'apps', 'app'])) {
        return {
            text: `Jalal has completed **10+ projects**, including:\n\n• **HRMS Web Platform** (React, TypeScript, MUI, Axios, Vite)\n• **HRMS Mobile App** (React Native, TypeScript, Android & iOS)\n• **GitHub Repository Search** (JavaScript, GitHub API)\n• **JavaScript Stack App** (Node.js, Express, MongoDB)\n• **API Integration & Bootstrap Portfolios**`,
            actions: [{ label: 'Explore Projects', type: 'scroll', target: 'work' }],
        };
    }

    // Skills / Tech Stack
    if (includesAny(query, ['skill', 'skills', 'stack', 'tech', 'technology', 'technologies', 'framework', 'language', 'backend', 'frontend'])) {
        return {
            text: `Here is Jalal's core tech stack:\n\n• **Frontend & Mobile:** React (80%), React Native (75%), TypeScript (75%), JavaScript (85%), Tailwind CSS (85%), HTML/CSS (90%), MUI, Vite\n• **Backend & DB:** Node.js (80%), Express.js (75%), PostgreSQL (70%), REST APIs\n• **Tools & Learning:** Git/GitHub, Agile/Scrum, plus exploring AWS, Docker, Next.js, GraphQL & MongoDB.`,
            actions: [{ label: 'View Skills Section', type: 'scroll', target: 'skills' }],
        };
    }

    // Currently learning / future
    if (includesAny(query, ['learn', 'learning', 'aws', 'docker', 'next', 'nextjs', 'graphql'])) {
        return {
            text: `Alongside his core React, React Native, and Node.js stack, Jalal is actively expanding into **${portfolioSkills.currentlyLearning.join(', ')}**.`,
            actions: [{ label: 'View Skills Section', type: 'scroll', target: 'skills' }],
        };
    }

    // Default helpful fallback
    return {
        text: `I specialize in answering questions about **Jalal Hussain's portfolio**.\n\nTry asking about:\n• **Experience** (Kalam 4 Solutions & TransGlobal Services)\n• **HRMS Web & Mobile projects**\n• **Skills** (React, React Native, TypeScript, Node.js, PostgreSQL)\n• **Contact & Resume** — or switch to the **Job Match** tab to compare a job description!`,
        actions: [
            { label: 'View Projects', type: 'scroll', target: 'work' },
            { label: 'Contact Jalal', type: 'scroll', target: 'contact' },
        ],
    };
}

export function analyzeJobDescription(rawJd) {
    const jd = normalizeText(rawJd);
    if (!jd || jd.length < 15) {
        return null;
    }

    const matchedSkills = findMentionedSkills(jd).map((skill) => skill.name);
    const missingKeywords = [];

    const bonusTerms = [
        { name: 'AWS', pattern: /\baws\b/i },
        { name: 'Docker', pattern: /\bdocker\b/i },
        { name: 'Next.js', pattern: /\bnext\.?js\b/i },
        { name: 'GraphQL', pattern: /\bgraphql\b/i },
    ];
    const learningMatches = [];
    bonusTerms.forEach((term) => {
        if (term.pattern.test(jd)) {
            learningMatches.push(term.name);
        }
    });

    const commonUnlistedTerms = [
        { name: 'Python', pattern: /\bpython\b/i },
        { name: 'Java', pattern: /\bjava\b/i },
        { name: 'Angular', pattern: /\bangular\b/i },
        { name: 'Vue.js', pattern: /\bvue(\.?js)?\b/i },
        { name: 'PHP / Laravel', pattern: /\b(php|laravel)\b/i },
        { name: 'Flutter', pattern: /\bflutter\b/i },
    ];
    commonUnlistedTerms.forEach((term) => {
        if (term.pattern.test(jd)) {
            missingKeywords.push(term.name);
        }
    });

    const relevantProjects = portfolioProjects.filter((project) =>
        project.technologies.some((tech) => jd.includes(tech.toLowerCase()))
    );

    const roleSignals = includesAny(jd, ['frontend', 'front-end', 'react', 'mobile', 'full stack', 'full-stack', 'javascript', 'web developer', 'software developer']);

    const totalDetected = matchedSkills.length + learningMatches.length + missingKeywords.length;
    let matchScore = 50;
    if (totalDetected > 0) {
        const weighted = matchedSkills.length * 1.0 + learningMatches.length * 0.5;
        matchScore = Math.round((weighted / totalDetected) * 100);
    } else if (roleSignals) {
        matchScore = 78;
    }

    if (roleSignals && matchedSkills.length >= 2) {
        matchScore = Math.max(matchScore, 80);
    }
    matchScore = Math.min(98, Math.max(35, matchScore));

    const experienceMatch = includesAny(jd, ['1 year', '2 year', '1-2', '2+', 'junior', 'mid'])
        ? '2 years of experience matches this role level well.'
        : 'Jalal brings 2 years of production experience across web & mobile apps.';

    return {
        matchScore,
        matchedSkills,
        learningMatches,
        missingKeywords,
        relevantProjects: (relevantProjects.length > 0 ? relevantProjects : portfolioProjects.slice(0, 2)).map((p) => p.title),
        experienceMatch,
    };
}
