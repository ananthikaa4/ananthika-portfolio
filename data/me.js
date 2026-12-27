// Everything personal on the site lives in this one file.
// Edit here and the desktop and the portfolio update together.

export const me = {
    name: "Ananthika C",
    first: "Ananthika",
    photo: "./images/ananthika.webp",
    email: "ananthikachandrasekaran4@gmail.com",
    github: "https://github.com/ananthikaa4",
    linkedin: "https://www.linkedin.com/in/ananthika-c-7996a3320/",
    tagline: "Bridging Intellect & Innovation",
    cgpa: "9.34",
    about: [
        "I believe growth comes from stepping outside my comfort zone, trying new things and constantly learning along the way.",
        "From creativity and innovation to problem-solving and collaboration, I enjoy experiences that challenge me to think differently.",
        "Rather than limiting myself to one path, I love exploring diverse interests and gaining new perspectives.",
        "Versatility is strength: being adaptable, open-minded and ready for whatever comes next.",
    ],
    interests: ["AI Agents & RAG", "Computer Vision", "Deep Learning", "Full-Stack Development", "Natural Language Processing", "Data Engineering"],
};

export const education = [
    {
        school: "Coimbatore Institute of Technology",
        years: "2024 - 2029",
        course: "M.Sc. Artificial Intelligence and Machine Learning (Integrated)",
        score: "CGPA 9.34",
    },
];

export const experience = [
    {
        role: "Machine Learning Intern",
        org: "Saafe Technology Solutions Pvt. Ltd., Coimbatore",
        when: "May 2026 - June 2026",
        text: "Worked on Bank Statement Analysis: data preprocessing, transaction labelling and model training pipelines to improve extraction and classification accuracy.",
    },
    {
        role: "Software Development Intern",
        org: "Precot Limited, Coimbatore",
        when: "November 2025 - December 2025",
        text: "Built an AI-powered email ticketing system that uses NLP text classification to identify intent and route incoming emails to the right department, reducing manual sorting.",
    },
    {
        role: "GT Marketing Intern",
        org: "Farmley",
        when: "July 2025 - December 2025",
        text: "Helped plan and run marketing initiatives to improve brand visibility and customer engagement, and reviewed market data.",
    },
];

export const roles = [
    { role: "Head of Technical Management", org: "Student Developers Cell, CIT", when: "2026 - Present", text: "Leading technical initiatives and coordinating student activities." },
    { role: "Technical Consultant", org: "Student Developers Cell, CIT", when: "2025 - 2026", text: "Supported technical projects and organised events." },
];

export const awards = [
    { place: "Winner", name: "Unhack with KLA 2026" },
    { place: "First Runner-Up", name: "Idea Hackathon" },
    { place: "First Runner-Up", name: "Vibe Coding Challenge" },
    { place: "Second Runner-Up", name: "Ideathon Smart Ideation" },
];

export const certificates = [
    "Oracle Certified Foundations Associate",
    "Databricks Accredited Databricks Fundamentals",
    "NPTEL - Fundamentals of Generative AI & LLM",
];

export const skills = {
    "Programming Languages": ["Python", "C"],
    "Machine Learning": ["Scikit-learn", "SHAP", "PyTorch", "TensorFlow", "OpenCV"],
    "Web Development": ["HTML", "CSS", "JavaScript", "React.js"],
    "Database": ["MySQL", "Oracle SQL", "MongoDB"],
    "Data Analytics": ["Power BI", "Databricks", "Seaborn", "NumPy", "Pandas"],
    "Tools & Platforms": ["Git", "GitHub", "Docker", "n8n", "Figma"],
    "Soft Skills": ["Strategic Planning", "Team Collaboration", "Time Management"],
};

// image: a file in public/images/projects, or leave it out to use the drawn cover
export const projects = {
    waferix: {
        name: "Waferix",
        title: "Semiconductor Wafer Defect Inspection",
        short: "Inspects semiconductor wafer images for defects. It detects, outlines and scores each one, and an offline assistant explains the findings.",
        image: "./images/projects/waferix.webp",
        github: "https://github.com/ananthikaa4/Waferix",
        tags: ["YOLOv8", "U-Net", "PatchCore", "PyTorch", "FastAPI", "React"],
        stats: ["0.998 mAP@50", "0.952 Dice", "1,000 synthetic images"],
        points: [
            "Built a three-stage computer vision pipeline with YOLOv8 for defect detection, U-Net for segmentation and PatchCore for unknown defect types.",
            "Used overlapping image tiles to keep small defects visible, and gave each defect a 0 to 100 risk score.",
            "Reached 0.998 mAP@50 and 0.952 Dice on 1,000 synthetic wafer images.",
            "Developed a React dashboard with a Python backend and an offline LLM assistant that answers questions and summarises saved findings.",
        ],
    },
    riskforge: {
        name: "RiskForge",
        title: "Carbon-Aware GPU Job Scheduling",
        short: "Schedules flexible GPU jobs for the hours when electricity is cleanest. It plans around forecast uncertainty so deadlines are still met.",
        github: "https://github.com/ananthikaa4/RiskForge",
        tags: ["Python", "LightGBM", "Conformal Prediction", "Robust MPC", "PuLP"],
        stats: ["7-9% lower emissions in simulation", "~90% interval coverage", "<1% deadline misses"],
        points: [
            "A scheduler that shifts flexible GPU jobs to low-carbon hours within their deadlines, using UK grid carbon intensity forecasts and the Alibaba PAI cluster trace.",
            "Conformal prediction raises forecast interval coverage from 74.6% to about 90%, so the scheduler knows how far to trust each forecast.",
            "In simulation, the robust MPC scheduler cut emissions by 7 to 9% with under 1% deadline misses.",
            "Benchmarked against greedy, threshold and MILP schedulers, with savings checked against marginal emission estimates and GPU energy measured on a Tesla T4.",
        ],
    },
    radfrac: {
        name: "RadFrac",
        title: "AI-Powered Fracture Screening and Decision Support",
        short: "Screens X-rays for possible fractures and shows how sure it is. Built to support clinicians where no radiologist is available.",
        github: "https://github.com/ananthikaa4/RadFrac",
        tags: ["MobileNetV2", "XGBoost", "Grad-CAM", "FastAPI", "Streamlit"],
        stats: ["95% accuracy on synthetic images", "310x fewer parameters", "~91 ms on CPU"],
        points: [
            "Developed X-ray fracture classification models using transfer learning, XGBoost, LightGBM and CatBoost; MobileNetV2 reached 95% accuracy and 0.952 F1-score on synthetic test images.",
            "Applied knowledge distillation to cut model size from 8.62 MB to 0.03 MB, with about 91 ms CPU inference latency.",
            "Integrated Grad-CAM, uncertainty estimation with 40 Monte Carlo Dropout passes, automated PDF referral reports and risk-based triage.",
        ],
    },
    yatswap: {
        name: "YatSwap",
        title: "Railway Seat Swapping and Coordination Platform",
        short: "Helps train passengers swap berths with everyone's consent. It finds direct and chain swaps and brings split families together.",
        image: "./images/projects/yatswap.webp",
        github: "https://github.com/ananthikaa4/YatSwap",
        tags: ["React", "Node.js", "Express", "MongoDB"],
        stats: ["98.5% matching correctness", "35 ms matching", "30% fewer exchanges"],
        points: [
            "Built a full-stack berth-swapping platform using React, Node.js, Express and MongoDB, with an average API response time of 120 ms.",
            "Engineered a graph-based matching algorithm for direct and chain swaps, with 98.5% matching correctness and 35 ms average execution time across 1,000 simulated requests.",
            "Developed a family regrouping and priority-based matching algorithm that reduced required seat exchanges by 30%.",
        ],
    },
    evision: {
        name: "EVision",
        title: "Electric Vehicle Sales Analysis & Dashboard",
        short: "Cleans and analyses Indian EV sales data. An interactive dashboard shows the leading states, segments and trends.",
        image: "./images/projects/evision.webp",
        github: "https://github.com/ananthikaa4/EVision",
        tags: ["Pandas", "NumPy", "SQL", "Excel", "Power BI"],
        stats: ["99.5% validation pass rate", "35% faster queries", "<2 s dashboard"],
        points: [
            "Built an end-to-end analytics pipeline to clean, transform and validate Indian EV sales data (2015-2020), with a 99.5% validation pass rate.",
            "Optimised SQL queries for regional demand, segmentation and seasonal trends, reducing execution time by 35%.",
            "Developed an interactive Power BI dashboard, revealing that two- and three-wheelers made up about 95% of total EV sales.",
        ],
    },
    paynpatch: {
        name: "Pay N Patch",
        title: "Rental Property Management Platform",
        short: "Connects tenants, owners and service providers in one app. It handles rent payments and tracks repair requests until they are fixed.",
        github: "https://github.com/ananthikaa4/PAY_N_PATCH",
        tags: ["React", "Node.js", "Express", "MySQL"],
        stats: ["3 user roles", "Digital rent payments", "Complaint tracking"],
        points: [
            "Built a multi-role web application linking tenants, owners and service providers, with role-based access control and relational data modelling in MySQL.",
            "Implemented a digital rent payment workflow alongside a complaint pipeline covering submission, assignment and resolution.",
            "Streamlined maintenance request workflows, targeting a 40% reduction in complaint response time.",
        ],
    },
};

export const project_order = ["waferix", "riskforge", "radfrac", "yatswap", "evision", "paynpatch"];

// Internship certificates: black and white while they orbit, full colour when opened.
export const letters = [
    { name: "Saafe Technology Solutions", image: "./images/certificates/saafe.webp" },
    { name: "Precot Limited", image: "./images/certificates/precot.webp" },
    { name: "Farmley", image: "./images/certificates/farmley.webp" },
];
