let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

const projectsData = {
    "moluccas": {
        title: "Moluccas-Food — Interactive Culinary Game",
        tags: ["Next.js", "React", "TypeScript", "Phaser.js", "Tailwind CSS"],
        images: ["project1.png"],
        description:
            "An interactive web-based educational cooking game introducing traditional Maluku cuisine—such as Papeda, Ikan Kuah Kuning, and Colo-Colo—through intuitive drag-and-drop gameplay, custom visual assets, and relaxing background music.",
        features: [
            "Interactive drag-and-drop cooking mechanics built with Phaser.js inside a Next.js & React environment.",
            "Showcases authentic Maluku dishes including Papeda, Ikan Kuah Kuning, and Colo-Colo with cultural context.",
            "Custom visual assets paired with relaxing background music for an engaging educational experience.",
            "Responsive modern UI styled with Tailwind CSS and type-safe architecture using TypeScript."
        ],
        github: "https://github.com/KemuelEthnan/Moluccas-Food"
    },
    "ai-automation": {
        title: "Automated Essay Grading System with Gemini AI & n8n",
        tags: [
            "n8n",
            "Gemini 1.5 Flash API",
            "Docker",
            "WSL 2",
            "ngrok",
            "Google Apps Script",
            "Google Workspace",
            "SMTP"
        ],
        images: ["project2.png"],
        description:
            "An end-to-end AI workflow automation system developed as a technical implementation module (SMKN 2 Surakarta, Mersif Lab, & Aenuma Tech) to grade complex student essay exams covering up to 35 rubric criteria. Student submissions from Google Forms are dispatched via Google Apps Script to a self-hosted n8n instance on Docker, evaluated by Gemini 1.5 Flash, logged into Google Sheets, and emailed back to students as personalized feedback.",
        features: [
            "Self-Hosted Infrastructure: Deployed n8n locally via Docker Desktop with WSL 2 (Ubuntu), persistent volumes, and ngrok static domain tunneling.",
            "Fault-Tolerant Ingestion: Integrated Google Forms & Sheets with a custom Google Apps Script Web App featuring failover triggers and a processing lock to prevent duplicate grading.",
            "Text Sanitization & Queue Control: Custom JavaScript nodes to sanitize inputs paired with single-item batching and a 90-second wait loop to prevent API rate-limiting.",
            "AI Rubric Evaluation & Validation: Connected to Google Gemini 1.5 Flash API with automated Markdown stripping, JSON parsing, and schema validation.",
            "Automated Reporting: Logs final scores in Google Sheets and sends personalized grading feedback via Gmail SMTP."
        ],
        github: ""
    },
    "kinect-3d": {
        title: "Web 3D Scan Kinect",
        tags: ["Microsoft Kinect", "3D Visualization", "Point Cloud", "HTML5", "CSS3", "JavaScript"],
        images: ["project3.png"],
        description:
            "A web-based 3D visualization and spatial scanning interface utilizing Microsoft Kinect depth sensors to capture and render 3D point clouds and object meshes directly in the browser, bridging hardware depth-sensing technology with interactive web graphics.",
        features: [
            "Captures spatial depth data from Microsoft Kinect sensors and renders 3D point clouds and object meshes in the browser.",
            "Real-time interactive 3D viewport for inspecting scanned objects from multiple angles.",
            "Bridges physical hardware depth-sensing pipelines with lightweight web-based graphics rendering.",
            "Clean, responsive control interface built for testing and demonstrating spatial scanning workflows."
        ],
        github: "https://github.com/KemuelEthnan/webkinect"
    },
    "yourhouse": {
        title: "YourHouseWeb — Real Estate & Property Platform",
        tags: ["Laravel", "PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
        images: ["project4.png"],
        description:
            "A full-stack web-based property management and real estate listing platform built with the Laravel framework. Designed to manage both property sales (Buy) and rental listings (Rent) with a structured relational database and clean user interface.",
        features: [
            "Complete CRUD (Create, Read, Update, Delete) functionality for managing property listings.",
            "Integrated image upload and storage handling for property galleries.",
            "Relational database architecture supporting distinct categories for Buy and Rent listings.",
            "Responsive property showcase designed for effortless browsing and discovery."
        ],
        github: "https://github.com/KemuelEthnan/YourHouseWeb"
    }
};

// ================= HELPER MODAL =================
function openModal(modalElement) {
    modalElement.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalElement) {
    modalElement.classList.remove('active');
    document.body.style.overflow = '';
}

// ================= HIRE MODAL =================
const hireBtn = document.getElementById('hire-btn');
const hireModal = document.getElementById('hire-modal');
const closeHireBtn = document.getElementById('close-hire-modal');
const hireToContactBtn = document.getElementById('hire-to-contact');

hireBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(hireModal);
});

closeHireBtn.addEventListener('click', () => closeModal(hireModal));
hireToContactBtn.addEventListener('click', () => closeModal(hireModal));

hireModal.addEventListener('click', (e) => {
    if (e.target === hireModal) closeModal(hireModal);
});

// ================= PROJECT REVIEW MODAL =================
const projectModal = document.getElementById('project-modal');
const closeProjectBtn = document.getElementById('close-project-modal');
const reviewBtns = document.querySelectorAll('.review-btn');

const modalTitle = document.getElementById('modal-project-title');
const modalTags = document.getElementById('modal-project-tags');
const modalGallery = document.getElementById('modal-project-gallery');
const modalDesc = document.getElementById('modal-project-desc');
const modalFeatures = document.getElementById('modal-project-features');
const modalLinks = document.getElementById('modal-project-links');

reviewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-project');
        const project = projectsData[key];
        if (!project) return;

        modalTitle.textContent = project.title;

        // Render Tech Stack Tags
        modalTags.innerHTML = project.tags
            .map((tag) => `<span class="modal-tag">${tag}</span>`)
            .join('');

        // Render Galeri Dokumentasi Gambar
        modalGallery.innerHTML = project.images
            .map((src, idx) => `<img src="${src}" alt="${project.title} documentation ${idx + 1}">`)
            .join('');

        // Render Deskripsi & Fitur
        modalDesc.textContent = project.description;
        modalFeatures.innerHTML = project.features
            .map((item) => `<li>${item}</li>`)
            .join('');

        // Render Link GitHub
        modalLinks.innerHTML = project.github
            ? `<a href="${project.github}" target="_blank" class="btn"><i class='bx bxl-github'></i> View on GitHub</a>`
            : '';

        // Reset posisi scroll modal ke paling atas setiap kali dibuka
        projectModal.querySelector('.modal-body').scrollTop = 0;
        openModal(projectModal);
    });
});

closeProjectBtn.addEventListener('click', () => closeModal(projectModal));

projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal(projectModal);
});

// Tutup modal apa pun dengan tombol ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal(hireModal);
        closeModal(projectModal);
    }
});

// ================= CONTACT FORM -> KIRIM KE EMAIL =================
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formStatus = document.getElementById('form-status');

const YOUR_EMAIL = "kemuelraharjo@gmail.com";

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";
    formStatus.className = "form-status";

    const formData = new FormData(contactForm);
    const payload = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone') || '-',
        _subject: `Portfolio Contact: ${formData.get('subject')}`,
        message: formData.get('message'),
        _template: "table"
    };

    try {
        const response = await fetch(`https://formsubmit.co/ajax/${YOUR_EMAIL}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok && (result.success === "true" || result.success === true)) {
            formStatus.textContent = "Pesan berhasil terkirim! Terima kasih telah menghubungi saya.";
            formStatus.classList.add('success');
            contactForm.reset();
        } else {
            throw new Error(result.message || "Gagal mengirim pesan.");
        }
    } catch (error) {
        formStatus.textContent = "Terjadi kesalahan saat mengirim pesan. Pastikan web dijalankan via Live Server / hosting, bukan file lokal.";
        formStatus.classList.add('error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
    }
});