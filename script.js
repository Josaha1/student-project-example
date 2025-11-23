// ========== Welcome Animation ==========
document.addEventListener('DOMContentLoaded', function() {
    // แสดงข้อความต้อนรับ
    console.log('🎉 ยินดีต้อนรับสู่ Portfolio ของฉัน!');
    console.log('📝 แก้ไขข้อมูลของคุณใน index.html ได้เลย!');

    // เพิ่ม animation ให้กับ elements
    animateOnScroll();

    // แสดง Alert ต้อนรับ (ลบออกได้ถ้าไม่ต้องการ)
    setTimeout(() => {
        showWelcomeToast();
    }, 1000);
});

// ========== Change Theme Function ==========
let isDarkTheme = false;

function changeTheme() {
    isDarkTheme = !isDarkTheme;
    document.body.classList.toggle('dark-theme');

    // แสดงข้อความแจ้งเตือน
    const theme = isDarkTheme ? 'โหมดมืด 🌙' : 'โหมดสว่าง ☀️';
    showToast(`เปลี่ยนเป็น${theme}แล้ว!`);

    // เก็บค่าการตั้งค่าไว้ใน localStorage
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
}

// โหลดธีมจาก localStorage เมื่อเปิดหน้าเว็บ
window.addEventListener('load', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        isDarkTheme = true;
        document.body.classList.add('dark-theme');
    }
});

// ========== Toast Notification ==========
function showToast(message) {
    // สร้าง toast element
    const toast = document.createElement('div');
    toast.className = 'toast align-items-center text-white bg-primary border-0 position-fixed bottom-0 end-0 m-3';
    toast.setAttribute('role', 'alert');
    toast.style.zIndex = '9999';
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;

    document.body.appendChild(toast);

    // แสดง toast
    const bsToast = new bootstrap.Toast(toast, {
        autohide: true,
        delay: 3000
    });
    bsToast.show();

    // ลบ toast element หลังจากปิด
    toast.addEventListener('hidden.bs.toast', function() {
        toast.remove();
    });
}

// ========== Welcome Toast ==========
function showWelcomeToast() {
    showToast('👋 สวัสดี! ยินดีต้อนรับสู่ Portfolio ของฉัน');
}

// ========== Smooth Scroll Animation ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // ปิด navbar บนมือถือ
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                bootstrap.Collapse.getInstance(navbarCollapse).hide();
            }
        }
    });
});

// ========== Animate on Scroll ==========
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });

    // เพิ่ม observer ให้กับ cards และ sections
    document.querySelectorAll('.skill-card, .card, section').forEach(element => {
        observer.observe(element);
    });
}

// ========== Progress Bar Animation ==========
window.addEventListener('scroll', function() {
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress-bar');

    if (skillsSection && isElementInViewport(skillsSection)) {
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
                bar.style.transition = 'width 1.5s ease-in-out';
            }, 100);
        });
    }
});

// ========== Check if Element is in Viewport ==========
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ========== Click Counter (ตัวอย่างการใช้งาน) ==========
let clickCount = 0;

document.querySelector('.hero-section')?.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn')) {
        clickCount++;
        console.log(`คุณคลิกปุ่มไปแล้ว ${clickCount} ครั้ง`);
    }
});

// ========== Dynamic Year in Footer ==========
window.addEventListener('load', function() {
    const footer = document.querySelector('footer p');
    if (footer) {
        const currentYear = new Date().getFullYear();
        footer.innerHTML = footer.innerHTML.replace('2024', currentYear);
    }
});

// ========== Navbar Active Link ==========
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========== Easter Egg: Konami Code ==========
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiPattern.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.transform = 'rotate(360deg)';
    document.body.style.transition = 'transform 2s ease';

    setTimeout(() => {
        document.body.style.transform = 'rotate(0deg)';
        showToast('🎮 Easter Egg! คุณพบรหัสลับแล้ว!');
    }, 2000);
}

// ========== Print Debug Info ==========
console.log(`
╔═══════════════════════════════════════╗
║   🎓 Student Portfolio Website       ║
║   📚 Bootstrap 5 + JavaScript        ║
║   🚀 Ready for GitHub Pages!         ║
╚═══════════════════════════════════════╝
`);
