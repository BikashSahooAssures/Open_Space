// EDIT YOUR RESUME CONTENT IN THIS FILE, then save and refresh the browser.
// Rich text uses plain strings and { text: "...", bold: true } for emphasis.
// Keep spaces inside strings: they separate words around bold phrases.
const resumeData = {
    // UPDATE YOUR PERSONAL AND CONTACT DETAILS HERE
    personal: {
        name: "BIKASH CHANDRA SAHOO",
        jobTitle: "QA Engineer  |  Automation Test Engineer  |  Software Test Engineer",
        phone: "+91-8249073673",
        email: "bikashsahoo.qa@gmail.com",
        location: "Delhi, India",
        linkedin: {
            text: "linkedin.com/in/bikash-sahoo ",
            url: "http://www.linkedin.com/in/bikash-sahoo-57b0b6213"
        }
    },

    // These labels and this order match the original Word resume.
    headings: {
        summary: "PROFESSIONAL SUMMARY",
        skills: "TECHNICAL SKILLS",
        experience: "PROFESSIONAL EXPERIENCE",
        projects: "PROJECT EXPERIENCE",
        certifications: "CERTIFICATIONS & AWARDS",
        education: "EDUCATION",
        techStack: "Tech Stack: "
    },
    sectionOrder: ["summary", "skills", "experience", "projects", "certifications", "education"],

    // EDIT YOUR PROFESSIONAL SUMMARY HERE
    summary: [
        "Results-driven ",
        { text: "QA Engineer with 2 years of experience", bold: true },
        " in end-to-end quality assurance for enterprise web applications. Proficient across the full testing spectrum — ",
        { text: "manual, functional, regression, API, automation, database, performance, and security testing", bold: true },
        ". Experienced in building ",
        { text: "Selenium-Python automation frameworks", bold: true },
        " using PyTest and Page Object Model, with working knowledge of Behave BDD. Skilled in designing ",
        { text: "edge-case test scenarios", bold: true },
        ", identifying ",
        { text: "critical bugs", bold: true },
        ", and using ",
        { text: "Generative AI", bold: true },
        " to reduce test case creation time by ",
        { text: "60%", bold: true },
        ". Earned the ",
        { text: "On-Spot Performance Award", bold: true },
        " for on-time client delivery. Actively growing toward ",
        { text: "Automation QA / SDET", bold: true },
        " roles with focus on CI/CD, Playwright, and AI-driven testing methodologies."
    ],

    // UPDATE YOUR TECHNICAL SKILLS HERE
    // Add a skill as another quoted item in the appropriate items array.
    skills: [
        {
            category: "Manual & Functional",
            items: [
                "Functional", "Regression", "Smoke", "Sanity", "UI", "Integration",
                "Test Case Design", "Defect Reporting", "Defect Tracking", "Retesting"
            ]
        },
        {
            category: "Automation",
            items: [
                "Selenium WebDriver (Python)", "PyTest", "Page Object Model",
                "Python Requests Library", "Data-Driven Testing", "Behave BDD (working knowledge)"
            ]
        },
        {
            category: "API & Database",
            items: [
                "Postman", "REST API Testing", "Payload/Status Code/JSON Validation",
                "Authentication & Authorization Testing", "PostgreSQL "
            ]
        },
        {
            category: "Performance & Security",
            items: ["JMeter (Load Testing)", "OWASP ZAP (Vulnerability Scanning)"]
        },
        {
            category: "Tools",
            items: [
                "Jira", "GitLab", "GitHub", "VS Code", "Allure Report", "Chrome DevTools",
                "TestSprite", "Generative AI (AI-assisted test case generation)"
            ]
        },
        {
            category: "Processes",
            items: ["Agile", "Scrum", "SDLC", "STLC", "Defect Life Cycle"]
        },
        {
            category: "Currently Learning",
            items: ["Playwright (Python)", "CI/CD Pipeline Integration (GitLab CI)"]
        }
    ],

    // ADD OR UPDATE YOUR WORK EXPERIENCE HERE
    // Add another company by copying one complete object inside this array.
    experience: [
        {
            company: "Sharajman Technologies",
            location: "Delhi, India",
            dates: "Sept 2024 – Present",
            overview: [
                "End-to-end QA delivery across enterprise web applications through the complete STLC in ",
                { text: "Agile", bold: true },
                " environments — spanning test planning, execution, automation, API, performance, security, and release validation."
            ],
            bullets: [
                [
                    "Designed test cases (functional, regression, smoke, sanity, UI, integration) with emphasis on ",
                    { text: "edge cases", bold: true },
                    " and identified ",
                    { text: "critical bugs", bold: true },
                    " early — achieving ",
                    { text: "95%+ requirement coverage", bold: true },
                    " and improving release quality across sprint cycles."
                ],
                [
                    "Reported & tracked defects in Jira with structured reproduction steps, severity & priority — maintaining consistent first-time dev acceptance and reducing post-release defect leakage."
                ],
                [
                    "Leveraged ",
                    { text: "Generative AI for AI-assisted test case generation", bold: true },
                    ", reducing test case creation time by ",
                    { text: "60%", bold: true },
                    " while keeping coverage and review quality high."
                ],
                [
                    "Developed an ",
                    { text: "end-to-end Selenium-Python automation framework", bold: true },
                    " using ",
                    { text: "PyTest with Page Object Model (POM)", bold: true },
                    " for reusable, maintainable test scripts; working knowledge of ",
                    { text: "Behave BDD", bold: true },
                    "."
                ],
                [
                    "Executed ",
                    { text: "REST API testing", bold: true },
                    " via Postman & Python Requests — validating endpoints, payloads, auth flows, status codes & business assertions across all modules."
                ],
                [
                    "Conducted ",
                    { text: "JMeter load testing", bold: true },
                    " (100+ concurrent users) contributing to ",
                    { text: "~40% response time improvement", bold: true },
                    "; performed ",
                    { text: "OWASP ZAP", bold: true },
                    " security scans identifying vulnerabilities with severity classification."
                ],
                [
                    "Performed ",
                    { text: "PostgreSQL database validation", bold: true },
                    " using SQL queries to verify data integrity, backend consistency & UI accuracy across all test scenarios."
                ]
            ]
        }
    ],

    // ADD OR UPDATE YOUR PROJECTS HERE
    // Each project has its own name, dates, tools, and rich-text description.
    projects: [
        {
            name: "GenSOM Solar",
            dates: "Nov 2024 – Jan 2026 ",
            techStack: [
                "Selenium-Python", "PyTest", "POM", "Postman", "PostgreSQL", "JMeter",
                "OWASP ZAP", "Jira", "GitLab", "Allure Report"
            ],
            description: [
                "Led QA across different integrated modules — performing integration, functional, regression, UI, API, load, database & security testing achieving ",
                { text: "95%+ test coverage", bold: true },
                ". Built a ",
                { text: "PyTest-POM end-to-end automation framework", bold: true },
                " for regression scenarios. Validated UI workflows, API responses, role-based access control ",
                { text: "(RBAC) ", bold: true },
                "& database accuracy for full data consistency. Designed edge-case scenarios, identified critical bugs and used AI-assisted test case generation; received the ",
                { text: "On-Spot Performance Award", bold: true },
                " for on-time client delivery and client appreciation."
            ]
        },
        {
            name: "SECI – Integrated Power Trading & Energy Management System",
            dates: "Jan 2026 – Present",
            techStack: ["Postman", "REST API", "Generative AI", "Regression Suite", "Jira"],
            description: [
                "Tested an ",
                { text: "Integrated Power Trading & Energy Management System", bold: true },
                " that enables users to trade power and generate bills and reports. Performed ",
                { text: "end-to-end, functional, integration, UAT-ready and REST API testing", bold: true },
                " across the modules, covering critical business workflows such as ",
                { text: "bidding, energy surplus, contract management, billing and reporting", bold: true },
                ". Built a ",
                { text: "regression test suite", bold: true },
                " for repetitive test scenarios to speed up release validation, and used ",
                { text: "Generative AI for AI-assisted test case generation", bold: true },
                " to produce detailed test cases and reduce manual effort. Documented and tracked defects in Jira through the complete defect life cycle."
            ]
        }
    ],

    // ADD OR UPDATE YOUR CERTIFICATIONS AND AWARDS HERE
    // The original star marker is added by the rendering/export functions.
    certifications: [
        {
            title: "On-Spot Performance Award",
            details: " — Sharajman Technologies (2025) — for outstanding QA contribution and on-time client delivery."
        },
        {
            title: "Software Testing Professional Course",
            details: " — QSpiders Training Institute — Manual Testing, SDLC, STLC, Test Case Design, Defect Life Cycle, Agile QA."
        }
    ],

    // ADD OR UPDATE YOUR EDUCATION HERE
    education: [
        {
            degree: "B.Tech – Electrical Engineering",
            details: "Graduated: 2021  |  CGPA: 8.1 / 10",
            institution: "Orissa Engineering College, Bhubaneswar"
        }
    ]
};
