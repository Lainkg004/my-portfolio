// bca.js - Interactive BCA Student Portfolio
// This file contains all animations, interactivity, and editable student data
// To customize this portfolio, simply update the STUDENT object below with your information

// STUDENT DATA STRUCTURE - Edit this object with your personal information
const STUDENT = {
    name: "Vincent Aboubaka",
    course: "Bachelor of Computer Applications (BCA)",
    university: "PP Savani University",
    semester: "5th Semester",
    tagline: "Building real-world solutions through code and creativity.",
    photo: "https://i.pinimg.com/736x/52/07/11/5207118fff889853c6872a60d58af4a5.jpg",
    email: "vincent.aboubaka@gmail.com",
    socials: {
        github: "https://github.com/vincentaboubaka",
        linkedin: "https://linkedin.com/in/vincentaboubaka",
        hackerrank: "https://hackerrank.com/vincentaboubaka",
        leetcode: "https://leetcode.com/vincentaboubaka",
        codechef: "https://codechef.com/users/vincentaboubaka"
    },
    about: "I am a passionate BCA student with a strong foundation in computer science principles and practical programming skills. My academic journey has equipped me with expertise in software development, database management, and web technologies. I thrive on solving complex problems and building innovative solutions that bridge the gap between theoretical knowledge and real-world applications.",
    skills: {
        frontend: [
            { name: "HTML", level: 80 },
            { name: "CSS", level: 85 },
            { name: "JavaScript", level: 80 },
            { name: "React", level: 75 },
            { name: "Tailwind CSS", level: 85 }
        ],
        backend: [
            { name: "Node.js", level: 70 },
            { name: "Express", level: 65 },
            { name: "Python", level: 80 },
            { name: "PHP", level: 60 }
        ],
        database: [
            { name: "MySQL", level: 80 },
            { name: "MongoDB", level: 70 },
            { name: "SQLite", level: 75 }
        ],
        tools: [
            { name: "Git", level: 85 },
            { name: "VS Code", level: 90 },
            { name: "Figma", level: 60 },
            { name: "Postman", level: 75 }
        ],
        languages: [
            { name: "C", level: 85 },
            { name: "Python", level: 80 },
            { name: "Java", level: 65 },
            { name: "JavaScript", level: 80 }
        ]
    },
    achievements: [
        { 
            year: "2024", 
            title: "Top 10 in National Coding Challenge", 
            description: "Secured position among top 10 participants in National Level Coding Competition organized by TechGurus Inc." 
        },
        { 
            year: "2023", 
            title: "Best Project Award - College Tech Fest", 
            description: "Received award for developing a Smart Attendance System using facial recognition technology." 
        },
        { 
            year: "2023", 
            title: "University Topper in Database Management", 
            description: "Achieved highest marks in Database Management Systems course across the university." 
        },
        { 
            year: "2022", 
            title: "Hackathon Finalist - CodeInnovate 2022", 
            description: "Reached finals in inter-college hackathon with a team of 3 members, developing a campus navigation app." 
        }
    ],
    projects: [
        { 
            title: "Smart Attendance System", 
            tech: ["Python", "OpenCV", "Flask", "MySQL"], 
            demo: "#", 
            repo: "#",
            description: "A facial recognition-based attendance system that automates the process of marking attendance in classrooms and corporate environments. The system uses computer vision to identify students/employees and records their attendance in real-time.",
            image: "https://i.pinimg.com/1200x/f9/b1/eb/f9b1ebc617131e5d0dcd01eeaedfba4d.jpg"
        },
        { 
            title: "Campus Connect Web App", 
            tech: ["React", "Node.js", "MongoDB", "Express"], 
            demo: "#", 
            repo: "#",
            description: "A comprehensive platform for college students to connect, share resources, and collaborate on projects. Features include discussion forums, event management, and resource sharing capabilities.",
            image: "https://i.pinimg.com/1200x/87/f3/f1/87f3f144e1912f5697e0bdea36db314a.jpg"
        },
        { 
            title: "E-Commerce Analytics Dashboard", 
            tech: ["JavaScript", "Chart.js", "PHP", "MySQL"], 
            demo: "#", 
            repo: "#",
            description: "An interactive dashboard for e-commerce businesses to visualize sales data, customer behavior, and inventory management. Provides actionable insights through various charts and reports.",
            image: "https://i.pinimg.com/1200x/0c/17/31/0c17317db8d66595a606d5497124b6d8.jpg"
        },
        { 
            title: "Library Management System", 
            tech: ["Java", "JavaFX", "MySQL"], 
            demo: "#", 
            repo: "#",
            description: "A desktop application for managing library operations including book issuance, returns, member management, and inventory tracking. Features an intuitive GUI for easy navigation.",
            image: "https://i.pinimg.com/1200x/7c/b7/1c/7cb71c8af071a19e2622ebd0fad81caa.jpg"
        },
        { 
            title: "Task Management App", 
            tech: ["React Native", "Firebase", "Redux"], 
            demo: "#", 
            repo: "#",
            description: "A cross-platform mobile application for personal and team task management. Features include task categorization, deadline tracking, collaboration tools, and push notifications.",
            image: "https://i.pinimg.com/1200x/c1/71/15/c17115e4c072f72d895ee694b4f6f612.jpg"
        },
        { 
            title: "Weather Forecast Application", 
            tech: ["JavaScript", "API Integration", "CSS3"], 
            demo: "#", 
            repo: "#",
            description: "A responsive web application that provides real-time weather forecasts for locations worldwide. Integrates with a weather API to display current conditions and 5-day forecasts.",
            image: "https://i.pinimg.com/1200x/9e/53/3e/9e533e1205c635308e004d0cc8ebfe35.jpg"
        }
    ],
    internships: [
        { 
            company: "Tech Innovators Pvt Ltd", 
            role: "Frontend Development Intern", 
            year: "2024", 
            duration: "3 months",
            details: "Worked on responsive UI design for analytics dashboard using React and Tailwind CSS. Collaborated with backend team to integrate APIs and implemented state management using Redux.",
            skills: ["React", "Redux", "Tailwind CSS", "REST APIs"]
        },
        
        { 
            company: "Digital Solutions Inc", 
            role: "Web Development Intern", 
            year: "2023", 
            duration: "2 months",
            details: "Developed and maintained client websites using HTML, CSS, JavaScript and PHP. Assisted in database design and optimization for e-commerce platforms.",
            skills: ["HTML/CSS", "JavaScript", "PHP", "MySQL"]
        }
    ],
    certificates: [
        { 
            title: "Google Cloud Fundamentals", 
            issuer: "Google Cloud",
            date: "2024",
            link: "#"
        },
        { 
            title: "AWS Certified Cloud Practitioner", 
            issuer: "Amazon Web Services",
            date: "2023",
            link: "#"
        },
        { 
            title: "Python for Everybody", 
            issuer: "University of Michigan (Coursera)",
            date: "2023",
            link: "#"
        },
        { 
            title: "Frontend Web Development", 
            issuer: "freeCodeCamp",
            date: "2022",
            link: "#"
        },
        { 
            title: "Data Structures and Algorithms", 
            issuer: "Coding Ninjas",
            date: "2022",
            link: "#"
        },
        { 
            title: "Responsive Web Design", 
            issuer: "Udemy",
            date: "2022",
            link: "#"
        }
    ],
    codingProfiles: [
        {
            platform: "GitHub",
            icon: "github",
            username: "vincentaboubaka",
            stats: "15+ repositories",
            link: "https://github.com/vincentaboubaka"
        },
        {
            platform: "LeetCode",
            icon: "code",
            username: "vincentaboubaka",
            stats: "120+ problems solved",
            link: "https://leetcode.com/vincentaboubaka"
        },
        {
            platform: "HackerRank",
            icon: "hackerrank",
            username: "vincentaboubaka",
            stats: "4-star coder",
            link: "https://hackerrank.com/vincentaboubaka"
        },
        {
            platform: "CodeChef",
            icon: "codechef",
            username: "vincentaboubaka",
            stats: "2-star rating",
            link: "https://codechef.com/users/vincentaboubaka"
        },
        {
            platform: "LinkedIn",
            icon: "linkedin",
            username: "vincentaboubaka",
            stats: "500+ connections",
            link: "https://linkedin.com/in/vincentaboubaka"
        }
    ],
    theme: { 
        primary: "#00FFC8", 
        accent: "#FFD95A", 
        darkBg: "#0A0B1E", 
        text: "#F3F3F3" 
    }
};

// SEO Optimization Functions
function initializeSEO() {
    // Update page title dynamically based on section
    const updatePageTitle = () => {
        const sections = {
            '#about': 'About Vincent Aboubaka',
            '#skills': 'Skills & Technologies - Vincent Aboubaka',
            '#projects': 'Projects - Vincent Aboubaka',
            '#contact': 'Contact Vincent Aboubaka'
        };
        
        const currentSection = Object.keys(sections).find(section => 
            window.location.hash === section
        );
        
        if (currentSection) {
            document.title = `${sections[currentSection]} | BCA Portfolio`;
        }
    };

    // Update meta description based on content
    const updateMetaDescription = () => {
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription && window.location.hash === '#projects') {
            metaDescription.content = `View ${STUDENT.projects.length}+ projects by Vincent Aboubaka - BCA Student and Full Stack Developer specializing in ${STUDENT.skills.frontend.map(s => s.name).join(', ')} and more.`;
        }
    };

    // Initialize SEO features
    window.addEventListener('hashchange', () => {
        updatePageTitle();
        updateMetaDescription();
    });

    // Track page views for analytics (placeholder for actual analytics)
    const trackPageView = () => {
        console.log('Page viewed:', window.location.pathname + window.location.hash);
        // Add your analytics code here (Google Analytics, etc.)
    };

    // Update structured data with actual student info
    const updateStructuredData = () => {
        const script = document.querySelector('script[type="application/ld+json"]');
        if (script) {
            const data = JSON.parse(script.textContent);
            data.alumniOf.name = STUDENT.university;
            data.knowsAbout = [
                ...STUDENT.skills.frontend.map(s => s.name),
                ...STUDENT.skills.backend.map(s => s.name),
                ...STUDENT.skills.database.map(s => s.name),
                ...STUDENT.skills.languages.map(s => s.name)
            ];
            script.textContent = JSON.stringify(data);
        }
    };

    // Initialize all SEO functions
    updateStructuredData();
    trackPageView();
    updatePageTitle(); // Set initial page title
}

// Populate portfolio with student data
function initializePortfolio() {
    // Set basic student information
    document.getElementById('student-name').textContent = STUDENT.name;
    document.getElementById('student-course').textContent = STUDENT.course;
    document.getElementById('student-university').textContent = STUDENT.university;
    document.getElementById('current-semester').textContent = STUDENT.semester;
    document.getElementById('university-name').textContent = STUDENT.university;
    document.getElementById('about-bio').textContent = STUDENT.about;
    document.getElementById('contact-email').textContent = STUDENT.email;
    document.getElementById('contact-linkedin').textContent = STUDENT.socials.linkedin.replace('https://', '');
    document.getElementById('contact-github').textContent = STUDENT.socials.github.replace('https://', '');
    document.getElementById('footer-name').textContent = STUDENT.name;
    
    // Set student photo
    document.getElementById('student-photo').src = STUDENT.photo;
    
    // Initialize typed.js for tagline
    if (typeof Typed !== 'undefined') {
        new Typed('#typed-text', {
            strings: [STUDENT.tagline, "BCA Student | Future Developer", "Passionate about Technology & Innovation"],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true
        });
    } else {
        document.getElementById('typed-text').textContent = STUDENT.tagline;
    }
    
    // Set counters
    document.getElementById('projects-count').textContent = STUDENT.projects.length + '+';
    document.getElementById('internships-count').textContent = STUDENT.internships.length + '+';
    document.getElementById('languages-count').textContent = STUDENT.skills.languages.length + '+';
    document.getElementById('achievements-count').textContent = STUDENT.achievements.length + '+';
    
    // Populate skills section
    populateSkills();
    
    // Populate achievements
    populateAchievements();
    
    // Populate projects
    populateProjects();
    
    // Populate internships
    populateInternships();
    
    // Populate coding profiles
    populateCodingProfiles();
    
    // Populate certificates
    populateCertificates();
}

// Populate skills section with data from STUDENT object
function populateSkills() {
    const skillsContainer = document.getElementById('skills');
    const skillsGrid = skillsContainer.querySelector('.grid');
    
    // Clear existing content
    skillsGrid.innerHTML = '';
    
    // Create skill categories
    for (const [category, skills] of Object.entries(STUDENT.skills)) {
        const categoryElement = document.createElement('div');
        categoryElement.className = 'glassmorphism rounded-xl p-6 scroll-reveal';
        categoryElement.innerHTML = `
            <h3 class="text-xl font-bold mb-4 text-[#00FFC8] capitalize">${category}</h3>
            <div class="space-y-4">
                ${skills.map(skill => `
                    <div class="skill-item">
                        <div class="flex justify-between mb-1">
                            <span class="text-gray-300">${skill.name}</span>
                            <span class="text-[#FFD95A]">${skill.level}%</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-level="${skill.level}"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        skillsGrid.appendChild(categoryElement);
    }
}

// Populate achievements section
function populateAchievements() {
    const achievementsContainer = document.querySelector('#achievements .space-y-8');
    
    STUDENT.achievements.forEach(achievement => {
        const achievementElement = document.createElement('div');
        achievementElement.className = 'timeline-item scroll-reveal';
        achievementElement.innerHTML = `
            <div class="glassmorphism rounded-xl p-6">
                <div class="flex flex-col md:flex-row md:items-center mb-2">
                    <span class="text-[#00FFC8] font-bold text-lg md:mr-4">${achievement.year}</span>
                    <h3 class="text-xl font-bold">${achievement.title}</h3>
                </div>
                <p class="text-gray-300">${achievement.description}</p>
            </div>
        `;
        achievementsContainer.appendChild(achievementElement);
    });
}

// Populate projects section
function populateProjects() {
    const projectsContainer = document.querySelector('#projects .grid');
    
    STUDENT.projects.forEach(project => {
        const projectElement = document.createElement('div');
        projectElement.className = 'project-card glassmorphism rounded-xl overflow-hidden scroll-reveal';
        projectElement.innerHTML = `
            <div class="h-48 overflow-hidden">
                <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover">
            </div>
            <div class="p-6">
                <h3 class="text-xl font-bold mb-2 text-[#00FFC8]">${project.title}</h3>
                <div class="flex flex-wrap gap-2 mb-4">
                    ${project.tech.map(tech => `<span class="px-2 py-1 bg-gray-800 rounded text-xs">${tech}</span>`).join('')}
                </div>
                <p class="text-gray-300 text-sm mb-4 line-clamp-3">${project.description}</p>
                <div class="flex space-x-4">
                    <button class="view-project-details px-4 py-2 bg-[#00FFC8] text-[#0A0B1E] font-semibold rounded-lg text-sm hover:bg-[#00e6b3] transition-colors" data-project='${JSON.stringify(project).replace(/'/g, "&#39;")}'>
                        View Details
                    </button>
                    <a href="${project.demo}" class="px-4 py-2 border border-[#00FFC8] text-[#00FFC8] font-semibold rounded-lg text-sm hover:bg-[#00FFC8] hover:text-[#0A0B1E] transition-colors">
                        Live Demo
                    </a>
                </div>
            </div>
        `;
        projectsContainer.appendChild(projectElement);
    });
}

// Populate internships section
function populateInternships() {
    const internshipsContainer = document.querySelector('#internships .space-y-12');
    
    STUDENT.internships.forEach(internship => {
        const internshipElement = document.createElement('div');
        internshipElement.className = 'scroll-reveal';
        internshipElement.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="md:col-span-1">
                    <div class="glassmorphism rounded-xl p-6 h-full">
                        <h3 class="text-xl font-bold text-[#00FFC8] mb-2">${internship.company}</h3>
                        <p class="text-[#FFD95A] font-semibold mb-1">${internship.role}</p>
                        <p class="text-gray-400 text-sm">${internship.year} | ${internship.duration}</p>
                    </div>
                </div>
                <div class="md:col-span-2">
                    <div class="glassmorphism rounded-xl p-6 h-full">
                        <h4 class="text-lg font-bold mb-3">Role & Responsibilities</h4>
                        <p class="text-gray-300 mb-4">${internship.details}</p>
                        <div class="flex flex-wrap gap-2">
                            ${internship.skills.map(skill => `<span class="px-3 py-1 bg-gray-800 rounded-full text-sm">${skill}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        internshipsContainer.appendChild(internshipElement);
    });
}

// Populate coding profiles section
function populateCodingProfiles() {
    const profilesContainer = document.querySelector('#profiles .grid');
    
    STUDENT.codingProfiles.forEach(profile => {
        const profileElement = document.createElement('div');
        profileElement.className = 'profile-card h-40';
        profileElement.innerHTML = `
            <div class="profile-card-inner">
                <div class="profile-card-front glassmorphism rounded-xl flex flex-col items-center justify-center p-4">
                    <div class="text-3xl mb-2">
                        ${getProfileIcon(profile.icon)}
                    </div>
                    <h3 class="text-lg font-bold text-center">${profile.platform}</h3>
                    <p class="text-gray-400 text-sm text-center">${profile.username}</p>
                </div>
                <div class="profile-card-back glassmorphism rounded-xl flex flex-col items-center justify-center p-4 bg-[#00FFC8] text-[#0A0B1E]">
                    <h3 class="text-lg font-bold text-center mb-2">${profile.platform}</h3>
                    <p class="text-center font-semibold">${profile.stats}</p>
                    <a href="${profile.link}" target="_blank" class="mt-3 px-3 py-1 bg-[#0A0B1E] text-[#00FFC8] rounded text-sm font-semibold">
                        Visit Profile
                    </a>
                </div>
            </div>
        `;
        profilesContainer.appendChild(profileElement);
    });
}

// Get icon for coding profiles
function getProfileIcon(iconName) {
    const icons = {
        github: `<svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
        linkedin: `<svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
        code: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>`,
        hackerrank: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 10.885 0 12S13.287 24 12 24s-9.75-4.885-10.395-6c-.641-1.115-.641-10.885 0-12C2.25 4.886 10.715 0 12 0zm2.295 6.799c-.141 0-.258.115-.258.258v3.875H9.963V6.908h.701c.141 0 .254-.115.254-.258 0-.094-.049-.176-.123-.221L9.223 4.92c-.049-.063-.141-.109-.226-.109-.084 0-.16.045-.207.107L7.11 6.43c-.072.045-.12.126-.12.218 0 .143.113.258.255.258h.704l.008 10.035c0 .145.111.258.254.258h1.492c.142 0 .259-.113.259-.258v-4.004h4.073v4.152h-.699c-.142 0-.256.115-.256.258 0 .093.048.174.119.219l1.579 1.51c.044.061.141.109.225.109.085 0 .159-.045.208-.109l1.679-1.51c.072-.045.12-.127.12-.219 0-.143-.115-.258-.255-.258h-.704l-.007-10.034c0-.145-.114-.26-.255-.26h-1.494v.002z"/></svg>`,
        codechef: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M7.234 10.734h-.002c-.31 0-.618.013-.924.04-1.13.1-2.26.31-3.308.62-1.052.31-1.985.724-2.788 1.237C.31 12.744 0 13.376 0 14.138c0 .762.31 1.395.93 1.907.62.512 1.464.92 2.537 1.226 1.072.307 2.33.513 3.772.618 1.441.105 2.996.105 4.665 0 1.67-.105 3.205-.31 4.607-.618 1.402-.307 2.537-.767 3.412-1.38.874-.614 1.311-1.343 1.311-2.185 0-.842-.437-1.57-1.311-2.184-.875-.614-2.01-1.074-3.412-1.38-1.402-.308-2.937-.514-4.607-.62a30.75 30.75 0 0 0-1.847-.04zm9.534 1.406h.002c.31 0 .618-.014.924-.04 1.13-.1 2.26-.31 3.308-.62 1.052-.31 1.985-.724 2.788-1.237.62-.512.93-1.144.93-1.906 0-.762-.31-1.395-.93-1.907-.62-.512-1.464-.92-2.537-1.226-1.072-.307-2.33-.513-3.772-.618-1.441-.105-2.996-.105-4.665 0-1.67.105-3.205.31-4.607.618-1.402.307-2.537.767-3.412 1.38C.437 6.568 0 7.297 0 8.139c0 .842.437 1.57 1.311 2.184.875.614 2.01 1.074 3.412 1.38 1.402.308 2.937.514 4.607.62.615.026 1.23.04 1.847.04z"/></svg>`
    };
    
    return icons[iconName] || `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>`;
}

// Populate certificates section
function populateCertificates() {
    const certificatesContainer = document.querySelector('#certificates .grid');
    
    STUDENT.certificates.forEach(certificate => {
        const certificateElement = document.createElement('div');
        certificateElement.className = 'glassmorphism rounded-xl p-6 scroll-reveal';
        certificateElement.innerHTML = `
            <h3 class="text-lg font-bold mb-2 text-[#00FFC8]">${certificate.title}</h3>
            <p class="text-gray-300 mb-1">${certificate.issuer}</p>
            <p class="text-[#FFD95A] text-sm mb-4">${certificate.date}</p>
            <a href="${certificate.link}" class="text-[#00FFC8] hover:underline text-sm">View Certificate</a>
        `;
        certificatesContainer.appendChild(certificateElement);
    });
}

// Set up event listeners for interactivity
function setupEventListeners() {
    // Download resume button
    document.getElementById('download-resume').addEventListener('click', function() {
        generateResumePDF();
    });
    
    // Project details modal
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('view-project-details')) {
            const projectData = JSON.parse(e.target.getAttribute('data-project').replace(/&#39;/g, "'"));
            openProjectModal(projectData);
        }
    });
    
    // Close modal
    document.getElementById('close-modal').addEventListener('click', function() {
        closeProjectModal();
    });
    
    // Close modal when clicking outside
    document.getElementById('project-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeProjectModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeProjectModal();
        }
    });
    
    // Mobile menu toggle
    document.getElementById('mobile-menu').addEventListener('click', function() {
        toggleMobileMenu();
    });
    
    // Contact form submission
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            handleContactFormSubmit(e);
        });
    }
    
    // Navigation link clicks for mobile
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function() {
            // Close mobile menu if open
            const navMenu = document.querySelector('nav .hidden.md\\:flex');
            if (navMenu.classList.contains('flex')) {
                toggleMobileMenu();
            }
        });
    });
}

// Handle contact form submission
function handleContactFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const name = formData.get('name') || 'User';
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Netlify will automatically handle the form submission
    // You'll receive emails in your Netlify account notifications
    
    // Show success message after delay
    setTimeout(() => {
        submitButton.textContent = 'Message Sent!';
        submitButton.style.backgroundColor = '#10B981';
        
        // Reset form
        form.reset();
        
        // Show notification
        showNotification(`Thank you ${name}! Your message has been sent successfully. I'll get back to you soon.`);
        
        // Reset button after delay
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.style.backgroundColor = '';
        }, 3000);
    }, 1500);
}

// Generate PDF resume
function generateResumePDF() {
    if (typeof html2pdf !== 'undefined') {
        // Create a temporary element for PDF generation
        const element = document.createElement('div');
        element.innerHTML = `
            <div style="padding: 40px; font-family: Arial, sans-serif; color: #333;">
                <h1 style="color: #00FFC8; border-bottom: 2px solid #00FFC8; padding-bottom: 10px;">${STUDENT.name}</h1>
                <p style="color: #666; margin-bottom: 20px;">${STUDENT.course} | ${STUDENT.university}</p>
                
                <h2 style="color: #00FFC8; margin-top: 30px;">Contact Information</h2>
                <p>Email: ${STUDENT.email}</p>
                <p>LinkedIn: ${STUDENT.socials.linkedin}</p>
                <p>GitHub: ${STUDENT.socials.github}</p>
                
                <h2 style="color: #00FFC8; margin-top: 30px;">Skills</h2>
                ${Object.entries(STUDENT.skills).map(([category, skills]) => `
                    <h3 style="color: #FFD95A; margin-top: 15px;">${category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                    <p>${skills.map(skill => `${skill.name} (${skill.level}%)`).join(', ')}</p>
                `).join('')}
                
                <h2 style="color: #00FFC8; margin-top: 30px;">Projects</h2>
                ${STUDENT.projects.map(project => `
                    <div style="margin-bottom: 15px;">
                        <h3 style="color: #333; margin-bottom: 5px;">${project.title}</h3>
                        <p style="color: #666; margin-bottom: 5px;">Technologies: ${project.tech.join(', ')}</p>
                        <p>${project.description}</p>
                    </div>
                `).join('')}
                
                <h2 style="color: #00FFC8; margin-top: 30px;">Internships</h2>
                ${STUDENT.internships.map(internship => `
                    <div style="margin-bottom: 15px;">
                        <h3 style="color: #333; margin-bottom: 5px;">${internship.role} at ${internship.company}</h3>
                        <p style="color: #666; margin-bottom: 5px;">${internship.year} | ${internship.duration}</p>
                        <p>${internship.details}</p>
                    </div>
                `).join('')}
                
                <h2 style="color: #00FFC8; margin-top: 30px;">Achievements</h2>
                ${STUDENT.achievements.map(achievement => `
                    <div style="margin-bottom: 10px;">
                        <p><strong>${achievement.year}:</strong> ${achievement.title}</p>
                    </div>
                `).join('')}
            </div>
        `;
        
        const opt = {
            margin: 1,
            filename: `${STUDENT.name.replace(/\s+/g, '_')}_Resume.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        html2pdf().set(opt).from(element).save();
    } else {
        alert('Resume download functionality requires html2pdf.js library. Please ensure it is properly loaded.');
    }
}

// Open project modal with details
function openProjectModal(project) {
    document.getElementById('modal-title').textContent = project.title;
    
    const modalContent = document.getElementById('modal-content');
    modalContent.innerHTML = `
        <div class="mb-4">
            <img src="${project.image}" alt="${project.title}" class="w-full h-48 object-cover rounded-lg">
        </div>
        <div class="mb-4">
            <h4 class="text-lg font-bold mb-2 text-[#FFD95A]">Description</h4>
            <p class="text-gray-300">${project.description}</p>
        </div>
        <div class="mb-4">
            <h4 class="text-lg font-bold mb-2 text-[#FFD95A]">Technologies Used</h4>
            <div class="flex flex-wrap gap-2">
                ${project.tech.map(tech => `<span class="px-3 py-1 bg-gray-800 rounded-full text-sm">${tech}</span>`).join('')}
            </div>
        </div>
        <div class="flex space-x-4">
            <a href="${project.demo}" target="_blank" class="px-4 py-2 bg-[#00FFC8] text-[#0A0B1E] font-semibold rounded-lg text-sm hover:bg-[#00e6b3] transition-colors">
                Live Demo
            </a>
            <a href="${project.repo}" target="_blank" class="px-4 py-2 border border-[#00FFC8] text-[#00FFC8] font-semibold rounded-lg text-sm hover:bg-[#00FFC8] hover:text-[#0A0B1E] transition-colors">
                GitHub Repo
            </a>
        </div>
    `;
    
    document.getElementById('project-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close project modal
function closeProjectModal() {
    document.getElementById('project-modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Toggle mobile menu
function toggleMobileMenu() {
    const navMenu = document.querySelector('nav .hidden.md\\:flex');
    const isOpen = navMenu.classList.contains('flex');
    
    if (isOpen) {
        navMenu.classList.add('hidden');
        navMenu.classList.remove('flex', 'flex-col', 'absolute', 'top-16', 'left-0', 'w-full', 'bg-[#0A0B1E]', 'p-4', 'space-y-4');
    } else {
        navMenu.classList.remove('hidden');
        navMenu.classList.add('flex', 'flex-col', 'absolute', 'top-16', 'left-0', 'w-full', 'bg-[#0A0B1E]', 'p-4', 'space-y-4');
    }
}

// Handle contact form submission
function handleContactFormSubmit() {
    const form = document.querySelector('#contact form');
    const formData = new FormData(form);
    const name = formData.get('name') || 'User';
    
    // Show success message
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        submitButton.textContent = 'Message Sent!';
        submitButton.style.backgroundColor = '#10B981';
        
        // Reset form
        form.reset();
        
        // Show notification
        showNotification(`Thank you ${name}! Your message has been sent successfully.`);
        
        // Reset button after delay
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.style.backgroundColor = '';
        }, 3000);
    }, 1500);
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 glassmorphism rounded-lg p-4 text-white z-50 transform translate-x-full transition-transform duration-300';
    notification.innerHTML = `
        <div class="flex items-center">
            <svg class="w-5 h-5 text-[#00FFC8] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Animate counter numbers
function animateCounters() {
    const counters = document.querySelectorAll('#about [id$="-count"]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current) + '+';
        }, 16);
    });
}

// Initialize particle effect for hero section
function initializeParticles() {
    const heroSection = document.getElementById('hero');
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        z-index: -1;
    `;
    
    heroSection.style.position = 'relative';
    heroSection.appendChild(particlesContainer);
    
    // Create particles
    for (let i = 0; i < 15; i++) {
        createParticle(particlesContainer);
    }
}

// Create individual particles
function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: #00FFC8;
        border-radius: 50%;
        animation: float 6s infinite linear;
    `;
    
    // Random position
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const delay = Math.random() * 5;
    
    particle.style.left = `${left}%`;
    particle.style.top = `${top}%`;
    particle.style.animationDelay = `${delay}s`;
    
    // Add floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) translateX(${Math.random() * 100 - 50}px);
                opacity: 0;
            }
        }
    `;
    
    if (!document.querySelector('#particle-animation')) {
        style.id = 'particle-animation';
        document.head.appendChild(style);
    }
    
    container.appendChild(particle);
    
    // Remove and recreate particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
        createParticle(container);
    }, 6000 + delay * 1000);
}

// Initialize animations and scroll effects
function initializeAnimations() {
    // Scroll reveal animation
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    
    const scrollRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Animate skill bars if it's the skills section
                if (entry.target.closest('#skills')) {
                    setTimeout(() => {
                        const skillBars = entry.target.querySelectorAll('.skill-progress');
                        skillBars.forEach(bar => {
                            const level = bar.getAttribute('data-level');
                            bar.style.transform = `scaleX(${level / 100})`;
                        });
                    }, 300);
                }
                
                // Animate counters if it's the about section
                if (entry.target.closest('#about')) {
                    animateCounters();
                }
            }
        });
    }, { threshold: 0.1 });
    
    scrollRevealElements.forEach(el => scrollRevealObserver.observe(el));
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add hover effects to project cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Initialize particle effect for hero section
    initializeParticles();
}

// Add loading state management
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Remove loading spinner if exists
    const loadingSpinner = document.getElementById('loading-spinner');
    if (loadingSpinner) {
        loadingSpinner.style.display = 'none';
    }
});

// Add error handling for images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWExYjRlIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzAwZmZjOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIE5vdCBGb3VuZDwvdGV4dD48L3N2Zz4=';
        e.target.alt = 'Image not available';
    }
}, true);

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
    setupEventListeners();
    initializeAnimations();
    initializeSEO(); // SEO initialization
});

// Export STUDENT object for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { STUDENT };
}