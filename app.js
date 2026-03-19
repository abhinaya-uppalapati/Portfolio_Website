const projects = [
    {
        id: "ecommerce",
        title: "E-Commerce Platform & Recommendation Engine",
        shortDesc: "Full-stack platform handling 10k+ dynamic requests, secure sessions, and an AI-driven recommendation agent (35% engagement boost).",
        fullDesc: "A complete, production-ready e-commerce platform built to handle seamless shopping experiences. I designed the system from the ground up, utilizing modular agent architectures to handle authentication, recommendations, and state updates.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800&h=500",
        tech: ["React.js", "Node.js", "MongoDB", "Express", "JWT", "Python"],
        features: [
            "Built a full-stack E-commerce platform using React, Node.js, and MongoDB.",
            "Implemented JWT-based authentication and REST APIs for secure user sessions.",
            "Designed cart and order management system handling dynamic pricing and state updates (handled 10,000+ API requests).",
            "Designed modular agents including: Authentication Agent for user validation and Recommendation Agent for personalized suggestions.",
            "Included AI-based product recommendation logic improving user engagement by 35%."
        ],
        learned: "Mastered full-stack state management, secure API design, and integrating complex Machine Learning pipelines into a live Node.js backend.",
        challenges: "Debugging asynchronous state updates across the cart system and resolving model accuracy issues in the initial recommendation engine.",
        architecture: `src/
 ├── client/           # React Frontend
 │   ├── components/   # UI Components
 │   ├── pages/        # Views (Home, Cart, Admin)
 │   └── context/      # State Management
 ├── server/           # Node.js Backend
 │   ├── controllers/  # Business logic
 │   ├── models/       # MongoDB Schemas
 │   └── routes/       # API endpoints
 └── ai_agent/         # Python Flask Microservice (Recommendations)`,
        demoLink: "https://your-live-demo-link.vercel.app",
        codeLink: "https://github.com/abhinaya-uppalapati"
    },
    {
        id: "rps",
        title: "AI Rock Paper Scissors",
        shortDesc: "Real-time hand gesture recognition system achieving 92% accurate gesture classification using OpenCV.",
        fullDesc: "An interactive, real-time game where users play Rock Paper Scissors against an AI. The application processes live video streams and extracts hand landmarks to calculate winning strategies dynamically using a custom Prediction Agent.",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800&h=500",
        tech: ["Python", "OpenCV", "MediaPipe"],
        features: [
            "Developed a real-time hand gesture recognition system using OpenCV and MediaPipe.",
            "Achieved 92% accurate gesture classification for Rock-Paper-Scissors gameplay.",
            "Processed live video streams and extracted hand landmarks for zero-latency prediction.",
            "Designed modular Prediction Agent for highly optimized gesture recognition."
        ],
        learned: "Deeply understood computer vision techniques, real-time data processing, and efficient frame-rate optimization.",
        challenges: "Overcame severe lighting-dependent model accuracy problems by implementing dynamic contrast adjustments on incoming video frames.",
        architecture: `project/
 ├── app.py            # Main game loop
 ├── gesture_recog.py  # MediaPipe integration logic
 ├── ai_logic.py       # Computer opponent logic
 └── assets/           # UI sounds and graphics`,
        demoLink: "https://your-demo-link.netlify.app",
        codeLink: "https://github.com/abhinaya-uppalapati"
    },
    {
        id: "drone",
        title: "AI 3D Drone Simulator",
        shortDesc: "Intelligent 3D drone controlled by real-time gesture-based navigation using AI control mechanisms.",
        fullDesc: "A physics-based 3D drone simulation environment. Users can control the drone through intuitive hand gestures captured by their webcam. The system translates physical hand coordinates in 3D space into real-time pitch, yaw, roll, and altitude commands.",
        image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&q=80&w=800&h=500",
        tech: ["Python", "3D Engine", "Computer Vision"],
        features: [
            "Programmed accurate 3D drone flight physics.",
            "Integrated real-time computer vision streams with 3D engine physics pipelines via Navigation Agents.",
            "Optimized gesture-to-command translation pipeline reducing input lag by 40%."
        ],
        learned: "Gained significant experience merging complex physics logic with asynchronous computer vision streams in a continuous event loop.",
        challenges: "Balancing the CPU load between the object rendering and the complex physics computations.",
        architecture: `simulator/
 ├── engine/           # 3D rendering pipeline
 ├── physics/          # Aerodynamic simulation
 ├── input/            # Navigation Agent daemon
 └── main.py           # Execution entry point`,
        demoLink: "#",
        codeLink: "https://github.com/abhinaya-uppalapati"
    },
    {
        id: "weather",
        title: "Live Weather Dashboard",
        shortDesc: "A robust weather dashboard processing live external API data to display 7-day forecasting and key metrics.",
        fullDesc: "A sleek, dark-themed weather application that fetches data from OpenWeatherAPI. It provides live updates, 7-day forecasting, humidity and wind metrics, all dynamically rendered via vanilla JavaScript.",
        image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&q=80&w=800&h=500",
        tech: ["HTML", "CSS", "JavaScript", "REST API"],
        features: [
            "Integrated live external weather REST APIs handling dynamic state fetching.",
            "Implemented location-based dynamic search parsing and data sanitization.",
            "Reduced API response time parsing overhead by 30% using optimized fetching logic."
        ],
        learned: "Mastered JavaScript asynchronous fetching, API integration, and DOM manipulation without relying on framework bloat.",
        challenges: "Handling rate limits from external APIs and ensuring the dashboard degraded gracefully when offline.",
        architecture: "Simple Monolith Frontend (index.html, style.css, script.js)",
        demoLink: "https://weather-demo.vercel.app",
        codeLink: "https://github.com/abhinaya-uppalapati"
    }
];

const certificates = [
    { title: "TCS iON Career Edge – Young Professional", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1Nhada-zvY99QZunupHFP_HrrYrMkR_1Z/view" },
    { title: "HP LIFE – AI for Beginners", img: "https://images.unsplash.com/photo-1620712948343-0088b3d5b375?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1KTPMdG1KbZfVff6I5skPDOMl3WTaxKeE/view" },
    { title: "Cisco Networking Academy – Python Essentials 1", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1gDrGwcqb6So_3XqEz6h-IJqrKzU_9pkh/view" },
    { title: "MongoDB University – MongoDB Basics", img: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1H-lWCLriQri6rnj80P1_3e4I2IOTzjmr/view" },
    { title: "Google Cloud – Introduction to AI & LLMs", img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1BLUFLnjo_3brQyF2BG-IcfyIArKoJkjG/view" },
    { title: "Microsoft Azure – Generative AI Fundamentals", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/16ghcHJllHiD_ywj-M6dkc-mP86ZATJHL/view" },
    { title: "Great Learning – HTML Certificate", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1S_PYCgKu-iNjY73jkGIJUv77pkUBUD3E/view" },
    { title: "Great Learning – CSS Certificate", img: "https://images.unsplash.com/photo-1507238692062-5a042e9e18c4?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1_7ySWw2g1sMOYOLN4Obv4o5cZjQrQ9Mg/view" },
    { title: "IBM Cognitive Class – SQL & Relational Database 101", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1a4GDSlknQ2qq30Y4NrBKSkTf2pkCe0BM/view" },
    { title: "HackerRank – Python (Basic)", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1PbJSnZvGPoN8ZHdXPoDnT2aG7U7zjjHb/view" },
    { title: "HackerRank – SQL (Intermediate)", img: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1Plv7pQJMNr2FlRmTMYvQjuA4xQx9kMsF/view" },
    { title: "Deloitte Virtual Internship", img: "https://images.unsplash.com/photo-1554774853-719586f82d77?w=400&h=300&fit=crop", link: "https://drive.google.com/file/d/1lQZF1VPjGFQHRhKWujMdHPSib04DtBv0/view" }
];

document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Render Projects
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
        projects.forEach(proj => {
            const card = document.createElement('div');
            card.className = "proj-card glass-panel hover-glow";
            card.innerHTML = `
                <img src="${proj.image}" alt="${proj.title}" class="proj-img">
                <div class="proj-content">
                    <h3>${proj.title}</h3>
                    <div class="tag-container">
                        ${proj.tech.map(t => `<span class="tag tag-small">${t}</span>`).join('')}
                    </div>
                    <p>${proj.shortDesc}</p>
                    <div class="action-btns">
                        <button class="btn btn-outline" onclick="openModal('${proj.id}')">Details</button>
                        <a href="${proj.codeLink}" target="_blank" class="btn btn-outline" onclick="event.stopPropagation()"><i class="fa-brands fa-github"></i> GitHub Repo</a>
                        <a href="${proj.demoLink}" target="_blank" class="btn btn-primary" onclick="event.stopPropagation()">Live</a>
                    </div>
                </div>
            `;
            projectsGrid.appendChild(card);
        });
    }

    // Render Certs
    const certsGrid = document.getElementById('certs-grid');
    if (certsGrid) {
        certificates.forEach(cert => {
            const card = document.createElement('a');
            card.href = cert.link;
            card.target = "_blank";
            card.className = "cert-card glass-panel hover-glow";
            card.innerHTML = `
                <div class="cert-info">
                    <h4><i class="fa-solid fa-certificate" style="color: var(--accent-teal); margin-right: 8px;"></i>${cert.title} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.8rem; margin-left:5px;"></i></h4>
                    <p>Verified Credential</p>
                </div>
            `;
            certsGrid.appendChild(card);
        });
    }

    // Modal Logic
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });

    window.openModal = function(id) {
        const proj = projects.find(p => p.id === id);
        if(!proj) return;
        
        const modalBody = document.getElementById('modal-body');
        modalBody.innerHTML = `
            <img src="${proj.image}" class="modal-header-img" alt="Project Cover">
            <div class="modal-inner">
                <h2>${proj.title}</h2>
                <div class="tag-container" style="margin-bottom: 2rem;">
                    ${proj.tech.map(t => `<span class="tag tag-accent">${t}</span>`).join('')}
                </div>
                
                <h3 style="margin-bottom: 1rem;">Project Overview</h3>
                <p class="full-desc">${proj.fullDesc}</p>
                
                <h3 style="margin-bottom: 1rem;">Key Features & Impact</h3>
                <ul class="feature-list">
                    ${proj.features.map(f => `<li><i class="fa-solid fa-check" style="color:var(--accent-teal);margin-right:10px;"></i> ${f}</li>`).join('')}
                </ul>

                <h3 style="margin-bottom: 1rem;">What I Learned</h3>
                <p class="full-desc">${proj.learned}</p>
                
                <h3 style="margin-bottom: 1rem;">Challenges Faced</h3>
                <p class="full-desc">${proj.challenges}</p>

                <br>
                <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <h3 style="margin: 0;">Code Architecture</h3>
                    <a href="${proj.codeLink}" target="_blank" class="btn btn-outline" style="padding: 6px 16px; font-size:0.8rem;"><i class="fa-brands fa-github"></i> View Full Repo</a>
                </div>
                <div class="code-arch-box">${proj.architecture}</div>
                
                <div style="text-align: center; margin-top: 3rem;">
                    <a href="${proj.demoLink}" target="_blank" class="btn btn-primary" style="padding: 14px 40px; font-size: 1.1rem;">Launch Live Demo <i class="fa-solid fa-rocket"></i></a>
                </div>
            </div>
        `;
        modal.classList.remove('hidden');
    };

    // Resume Tracker & Email Copy logic
    const tracker = document.getElementById('download-tracker');
    let downloads = localStorage.getItem('resume_downloads') || 342;
    if(tracker) tracker.innerText = downloads;

    const resumeBtns = document.querySelectorAll('a[href="resume.pdf"]');
    resumeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            downloads++;
            localStorage.setItem('resume_downloads', downloads);
            if(tracker) tracker.innerText = downloads;
        });
    });

    const copyBtn = document.getElementById('copy-email-btn');
    if(copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText('abhinaya.uppalapati@example.com');
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = `<i class="fa-solid fa-check" style="margin-right: 8px; color: var(--accent-teal);"></i>Copied!`;
            setTimeout(() => { copyBtn.innerHTML = originalText; }, 2000);
        });
    }
});
