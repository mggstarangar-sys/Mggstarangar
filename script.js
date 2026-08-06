// Toggle Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Check Dark Mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// Toggle Mobile Menu
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Close menu when link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navMenu').classList.remove('active');
    });
});

// Smooth Scroll
function scrollTo(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Language Toggle (Hindi/English)
let currentLang = 'hi';
const translations = {
    en: {
        'school-name': 'Mahatma Gandhi Government School',
        'tagline': '"Quality Education, Bright Future"'
    },
    hi: {
        'school-name': 'महात्मा गांधी सरकारी स्कूल',
        'tagline': '"गुणवत्तापूर्ण शिक्षा, उज्ज्वल भविष्य"'
    }
};

function toggleLanguage() {
    currentLang = currentLang === 'hi' ? 'en' : 'hi';
    // Language toggle functionality can be expanded
    alert('Language toggled to: ' + (currentLang === 'hi' ? 'हिंदी' : 'English'));
}

// Form Submission
function submitForm(e) {
    e.preventDefault();

    const studentName = document.getElementById('studentName').value;
    const fatherName = document.getElementById('fatherName').value;
    const motherName = document.getElementById('motherName').value;
    const dob = document.getElementById('dob').value;
    const admClass = document.getElementById('admClass').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;

    // Validation
    if (!studentName || !fatherName || !motherName || !dob || !admClass || !phone || !email || !address) {
        alert('कृपया सभी क्षेत्र भरें!');
        return;
    }

    // Check phone number
    if (phone.length !== 10) {
        alert('कृपया 10 अंकों का मोबाइल नंबर दर्ज करें!');
        return;
    }

    // Form data
    const formData = {
        studentName,
        fatherName,
        motherName,
        dob,
        admClass,
        phone,
        email,
        address,
        submittedAt: new Date().toLocaleString('hi-IN')
    };

    // Store in localStorage (for demo)
    let applications = JSON.parse(localStorage.getItem('applications')) || [];
    applications.push(formData);
    localStorage.setItem('applications', JSON.stringify(applications));

    // Show success modal
    showModal();

    // Reset form
    document.querySelector('form').reset();

    // Log to console (for demonstration)
    console.log('Application Submitted:', formData);
}

// Modal Functions
function showModal() {
    document.getElementById('successModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('successModal').style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('successModal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideIn 0.6s ease-in-out';
        }
    });
}, observerOptions);

// Add slide-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Observe cards
document.querySelectorAll('.about-card, .class-card, .staff-card, .news-card, .facility-box').forEach(el => {
    observer.observe(el);
});

// Active navigation highlight on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Print receipt functionality
function printReceipt() {
    const applications = JSON.parse(localStorage.getItem('applications')) || [];
    if (applications.length > 0) {
        const lastApp = applications[applications.length - 1];
        const printContent = `
            <h2>आवेदन रसीद</h2>
            <p><strong>विद्यार्थी नाम:</strong> ${lastApp.studentName}</p>
            <p><strong>पिता का नाम:</strong> ${lastApp.fatherName}</p>
            <p><strong>माता का नाम:</strong> ${lastApp.motherName}</p>
            <p><strong>जन्मतिथि:</strong> ${lastApp.dob}</p>
            <p><strong>कक्षा:</strong> ${lastApp.admClass}</p>
            <p><strong>मोबाइल:</strong> ${lastApp.phone}</p>
            <p><strong>ईमेल:</strong> ${lastApp.email}</p>
            <p><strong>पता:</strong> ${lastApp.address}</p>
            <p><strong>सबमिट:</strong> ${lastApp.submittedAt}</p>
        `;
        const printWindow = window.open('', '', 'width=600,height=400');
        printWindow.document.write(printContent);
        printWindow.print();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('MGGS Taranagar Website Loaded Successfully! ✅');
});