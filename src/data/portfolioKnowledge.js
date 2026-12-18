export const portfolioProfile = {
    name: 'Jalal Hussain',
    role: 'Frontend & React Native Developer',
    education: 'BS Computer Science — University of Agriculture, Peshawar (2020–2024)',
    experienceYears: '2+ Years',
    projectsCount: '10+',
    email: 'hussainjalalcs@gmail.com',
    location: 'Available for remote & full-time roles worldwide',
    responseTime: 'Usually within 24 hours',
    resumeUrl: '/Jalal_Hussain_Resume.pdf',
    resumeFileName: 'Jalal_Hussain_Resume.pdf',
    github: 'https://github.com/Jalalhussain1',
    linkedin: 'https://www.linkedin.com/in/jalal-hussain-9b13262b1/',
    summary:
        "I'm a BS Computer Science graduate from the University of Agriculture, Peshawar with 2+ years of hands-on experience in frontend web and mobile development, building responsive interfaces with React, React Native, TypeScript, Material UI, Tailwind CSS, and integrating Node.js, Express.js, and PostgreSQL APIs.",
};

export const portfolioSkills = {
    frontend: [
        { name: 'HTML5', tier: 'Core Stack', aliases: ['html', 'html5'] },
        { name: 'CSS3 & SCSS', tier: 'Core Stack', aliases: ['css', 'css3', 'scss', 'sass'] },
        { name: 'JavaScript', tier: 'Core Stack', aliases: ['javascript', 'js', 'es6'] },
        { name: 'React', tier: 'Core Stack', aliases: ['react', 'reactjs', 'react.js'] },
        { name: 'React Native', tier: 'Production', aliases: ['react native', 'react-native', 'mobile', 'android', 'ios'] },
        { name: 'TypeScript', tier: 'Production', aliases: ['typescript', 'ts'] },
        { name: 'Tailwind CSS', tier: 'Core Stack', aliases: ['tailwind', 'tailwindcss'] },
        { name: 'Material UI (MUI)', tier: 'Production', aliases: ['mui', 'material ui', 'material-ui'] },
        { name: 'Bootstrap', tier: 'Proficient', aliases: ['bootstrap'] },
        { name: 'Vite', tier: 'Core Stack', aliases: ['vite'] },
    ],
    backend: [
        { name: 'Node.js', tier: 'Production', aliases: ['node', 'nodejs', 'node.js'] },
        { name: 'Express.js', tier: 'Production', aliases: ['express', 'expressjs', 'express.js'] },
        { name: 'PostgreSQL', tier: 'Production', aliases: ['postgres', 'postgresql', 'sql', 'database'] },
        { name: 'REST APIs', tier: 'Core Stack', aliases: ['rest', 'rest api', 'rest apis', 'api', 'apis', 'axios'] },
        { name: 'MySQL', tier: 'Familiar', aliases: ['mysql'] },
        { name: 'MongoDB', tier: 'Familiar', aliases: ['mongodb', 'mongo'] },
        { name: 'Python', tier: 'Familiar', aliases: ['python'] },
    ],
    toolsAndPractices: [
        { name: 'Git & GitHub', tier: 'Daily Use', aliases: ['git', 'github', 'version control'] },
        { name: 'Figma', tier: 'Design Sync', aliases: ['figma', 'ui/ux'] },
        { name: 'Agile / Scrum', tier: 'Team Workflow', aliases: ['agile', 'scrum', 'team'] },
        { name: 'Responsive Design', tier: 'Core Stack', aliases: ['responsive'] },
        { name: 'Debugging & Code Reviews', tier: 'Daily Use', aliases: ['debugging', 'testing', 'debug', 'test', 'code review'] },
    ],
    currentlyLearning: ['Next.js', 'AWS', 'Docker', 'GraphQL'],
};

export const portfolioExperience = [
    {
        role: 'HRMS Frontend Developer',
        company: 'TransGlobal Services (TGS)',
        duration: '06/2025 – Present',
        location: 'Lahore, Pakistan',
        summary: 'Leading frontend development across the Human Resource Management System (HRMS) web and mobile applications.',
        highlights: [
            'Built responsive UIs for HRMS Web (React, TypeScript, MUI) and Mobile (React Native).',
            'Integrated REST APIs for Employee Management, Department, Designation, Leave Management, and Attendance (Check-in/Check-out).',
            'Implemented reusable UI components and collaborated closely with backend engineers for stable releases.',
        ],
    },
    {
        role: 'Software Engineer',
        company: 'Kalam 4 Solutions',
        duration: '07/2024 – 04/2025',
        location: 'Islamabad, Pakistan',
        summary: 'Developed high-performance frontends and full-stack RESTful API integrations in a microservices architecture.',
        highlights: [
            'Built pixel-perfect React.js, TypeScript, Material UI, and CSS/SCSS frontends with Figma design specs.',
            'Built and integrated RESTful APIs using Node.js, Express.js, and PostgreSQL.',
            'Participated in code reviews and refactoring to reduce frontend bugs and improve maintainability.',
        ],
    },
];

export const portfolioProjects = [
    {
        title: 'HRMS Web Platform',
        category: 'Web',
        technologies: ['React', 'TypeScript', 'MUI', 'Axios', 'Vite'],
        description:
            'Enterprise Human Resource Management web portal covering Employee Management, Department, Designation, Leave Approvals, and Attendance tracking.',
    },
    {
        title: 'HRMS Mobile App',
        category: 'Mobile (Android & iOS)',
        technologies: ['React Native', 'TypeScript', 'React Navigation', 'AsyncStorage'],
        description:
            'Cross-platform Android and iOS HRMS mobile application for employee profiles, leave workflows, and daily attendance check-in/check-out.',
    },
    {
        title: 'SmartCashFlow',
        category: 'Full-Stack FinTech',
        technologies: ['React.js', 'Material UI', 'Node.js', 'Express.js', 'PostgreSQL'],
        description:
            'Receivables management automation platform achieving 90%+ early receivables settlement and a 30% reduction in management overhead.',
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
        title: 'Authentication & Stack App',
        category: 'Full-Stack',
        technologies: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
        description: 'Full-stack JavaScript app featuring user authentication, backend persistence, and responsive UI.',
    },
    {
        title: 'API Integration Explorer',
        category: 'Frontend',
        technologies: ['JavaScript', 'REST APIs', 'HTML', 'CSS'],
        description: 'Demonstrates asynchronous RESTful API consumption, data handling, and dynamic rendering.',
        live: 'https://jalalhussain1.github.io/Api-Calling/',
        github: 'https://github.com/Jalalhussain1/Api-Calling.git',
    },
];

export const quickPrompts = [
    { label: 'Experience', query: 'Tell me about Jalal experience' },
    { label: 'HRMS Project', query: 'Explain the HRMS web and mobile projects' },
    { label: 'SmartCashFlow', query: 'Tell me about SmartCashFlow project' },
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
            text: `Hello! I'm Jalal Hussain's Portfolio Assistant. Ask me about his **2+ years of experience** (TGS & Kalam 4 Solutions), **HRMS Web & Mobile**, **SmartCashFlow**, **React / React Native / TypeScript skills**, or **how to hire him**.`,
            actions: [
                { label: 'View Projects', type: 'scroll', target: 'work' },
                { label: 'Download Resume', type: 'download', href: portfolioProfile.resumeUrl },
            ],
        };
    }

    if (includesAny(query, ['resume', 'cv', 'download', 'pdf', 'biodata'])) {
        return {
            text: `You can download Jalal Hussain's resume directly below. It covers his **BS Computer Science** degree (University of Agriculture, Peshawar), work at **TransGlobal Services** & **Kalam 4 Solutions**, and his full-stack & mobile projects.`,
            actions: [
                { label: 'Download Resume (PDF)', type: 'download', href: portfolioProfile.resumeUrl },
                { label: 'View Experience', type: 'scroll', target: 'experience' },
            ],
        };
    }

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
            text: `Jalal is **available for remote & full-time opportunities** and usually responds **within 24 hours**.\n\n• **Email:** ${portfolioProfile.email}\n• **GitHub:** github.com/Jalalhussain1\n• **LinkedIn:** linkedin.com/in/jalal-hussain-9b13262b1\n\nYou can also reach out directly via the Contact form.`,
            actions: [
                { label: 'Go to Contact Form', type: 'scroll', target: 'contact' },
                { label: 'Download Resume', type: 'download', href: portfolioProfile.resumeUrl },
            ],
        };
    }

    if (includesAny(query, ['smartcashflow', 'cashflow', 'receivables', 'fintech'])) {
        return {
            text: `**SmartCashFlow** is a full-stack receivables automation platform built with **React.js, Material UI, Node.js, Express.js, and PostgreSQL**.\n\nIt automates receivables workflows to improve collection rates — achieving **90%+ early receivables payment** and a **30% reduction in management overhead**.`,
            actions: [{ label: 'See in Projects', type: 'scroll', target: 'work' }],
        };
    }

    if (includesAny(query, ['hrms', 'human resource', 'attendance', 'leave management', 'transglobal', 'tgs'])) {
        return {
            text: `At **TransGlobal Services (TGS)** (` +
                `06/2025 – Present, Lahore), Jalal works as an **HRMS Frontend Developer** across both the **HRMS Web Platform** (React, TypeScript, MUI, Axios, Vite) and **HRMS Mobile App** (React Native, TypeScript, React Navigation, AsyncStorage).\n\nHe implemented responsive UIs and REST API integrations for Employee Management, Department, Designation, Leave Management, and Check-in/Check-out Attendance.`,
            actions: [
                { label: 'See HRMS in Projects', type: 'scroll', target: 'work' },
                { label: 'See Experience', type: 'scroll', target: 'experience' },
            ],
        };
    }

    if (includesAny(query, ['kalam', 'kalam 4'])) {
        return {
            text: `At **Kalam 4 Solutions** (07/2024 – 04/2025, Islamabad), Jalal worked as a **Software Engineer**. He built React.js, TypeScript, Material UI, and CSS/SCSS frontends from Figma specs, built/integrated RESTful APIs with **Node.js, Express.js, and PostgreSQL**, and participated in code reviews.`,
            actions: [{ label: 'Go to Experience', type: 'scroll', target: 'experience' }],
        };
    }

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
            text: `**${portfolioProfile.name}** is a **${portfolioProfile.role}** with a **${portfolioProfile.education}** and **${portfolioProfile.experienceYears}** of professional experience.\n\n${portfolioProfile.summary}`,
            actions: [
                { label: 'About Section', type: 'scroll', target: 'about' },
                { label: 'View Skills', type: 'scroll', target: 'skills' },
            ],
        };
    }

    const mentionedSkills = findMentionedSkills(query);
    if (
        mentionedSkills.length > 0 &&
        !includesAny(query, ['all skills', 'tech stack', 'technologies', 'skills list'])
    ) {
        const skillLines = mentionedSkills
            .map((s) => `• **${s.name}** (${s.tier})`)
            .join('\n');

        return {
            text: `Yes! Jalal works with:\n\n${skillLines}\n\nHe has applied these across production apps including **HRMS Web & Mobile** and **SmartCashFlow**.`,
            actions: [
                { label: 'View Full Skills', type: 'scroll', target: 'skills' },
                { label: 'View Projects', type: 'scroll', target: 'work' },
            ],
        };
    }

    if (includesAny(query, ['experience', 'work history', 'company', 'companies', 'career', 'years', 'tajurba'])) {
        return {
            text: `Jalal has **2+ years of professional experience**:\n\n1. **HRMS Frontend Developer — TransGlobal Services (06/2025 – Present, Lahore):** Building the HRMS Web (React, TypeScript, MUI) and Mobile App (React Native) with REST API integration.\n2. **Software Engineer — Kalam 4 Solutions (07/2024 – 04/2025, Islamabad):** Built React/TypeScript/MUI frontends and Node.js/Express/PostgreSQL APIs.`,
            actions: [
                { label: 'Go to Experience', type: 'scroll', target: 'experience' },
                { label: 'Download Resume', type: 'download', href: portfolioProfile.resumeUrl },
            ],
        };
    }

    if (includesAny(query, ['project', 'projects', 'work', 'portfolio', 'built', 'build', 'demo', 'apps', 'app'])) {
        return {
            text: `Jalal's featured projects include:\n\n• **HRMS Web Platform** (React, TypeScript, MUI, Axios, Vite)\n• **HRMS Mobile App** (React Native, TypeScript, Android & iOS)\n• **SmartCashFlow** (React.js, Material UI, Node.js, Express.js, PostgreSQL)\n• **GitHub Repository Search** & **API Integration Explorer** (Live demos available)`,
            actions: [{ label: 'Explore Projects', type: 'scroll', target: 'work' }],
        };
    }

    if (includesAny(query, ['skill', 'skills', 'stack', 'tech', 'technology', 'technologies', 'framework', 'language', 'backend', 'frontend'])) {
        return {
            text: `Here is Jalal's core tech stack:\n\n• **Frontend & Mobile:** React, React Native, TypeScript, JavaScript, Tailwind CSS, Material UI (MUI), HTML5/CSS3/SCSS, Bootstrap\n• **Backend & Databases:** Node.js, Express.js, PostgreSQL, RESTful APIs, MySQL, MongoDB, Python\n• **Tools & Design:** Git/GitHub, Figma, Vite, Agile/Scrum`,
            actions: [{ label: 'View Skills Section', type: 'scroll', target: 'skills' }],
        };
    }

    if (includesAny(query, ['learn', 'learning', 'aws', 'docker', 'next', 'nextjs', 'graphql'])) {
        return {
            text: `Alongside his production React, React Native, TypeScript, and Node.js stack, Jalal is actively exploring **${portfolioSkills.currentlyLearning.join(', ')}**.`,
            actions: [{ label: 'View Skills Section', type: 'scroll', target: 'skills' }],
        };
    }

    return {
        text: `I specialize in answering questions about **Jalal Hussain's portfolio**.\n\nTry asking about:\n• **Experience** (TransGlobal Services & Kalam 4 Solutions)\n• **HRMS Web & Mobile** or **SmartCashFlow**\n• **Skills** (React, React Native, TypeScript, Node.js, PostgreSQL)\n• **Contact & Resume** — or switch to the **Job Match** tab to compare a job description!`,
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

    const roleSignals = includesAny(jd, [
        'frontend',
        'front-end',
        'react',
        'mobile',
        'full stack',
        'full-stack',
        'javascript',
        'web developer',
        'software engineer',
        'software developer',
    ]);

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
        ? '2+ years of production experience matches this role level well.'
        : 'Jalal brings 2+ years of production experience across web & mobile apps.';

    return {
        matchScore,
        matchedSkills,
        learningMatches,
        missingKeywords,
        relevantProjects: (relevantProjects.length > 0 ? relevantProjects : portfolioProjects.slice(0, 3)).map(
            (p) => p.title
        ),
        experienceMatch,
    };
}
