// 1. Particles.js Configuration
particlesJS('particles-js', {
    "particles": {
        "number": { "value": 60 },
        "color": { "value": "#6366f1" },
        "opacity": { "value": 0.4 },
        "size": { "value": 3 },
        "line_linked": { "enable": true, "color": "#6366f1", "opacity": 0.2 },
        "move": { "enable": true, "speed": 1.5 }
    }
});

// 2. Intersection Observer untuk Highlight Kartu Project
const observerOptions = {
    root: document.querySelector('.projects-wrapper'),
    threshold: 0.8,
    rootMargin: '0px -25% 0px -25%'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Hapus class aktif dari kartu lain 
            document.querySelectorAll('.project-card').forEach(c => c.classList.remove('is-active'));
            entry.target.classList.add('is-active');
        } else {
            entry.target.classList.remove('is-active');
        }
    });
}, observerOptions);

// Daftarkan semua kartu ke observer
document.querySelectorAll('.project-card').forEach(card => {
    observer.observe(card);
});

// Logika Scroll Otomatis ke Tengah saat Start
window.addEventListener('load', () => {
    const wrapper = document.querySelector('.projects-wrapper');
    const scrollTarget = (wrapper.scrollWidth / 2) - (window.innerWidth / 2);

    wrapper.scrollTo({
        left: scrollTarget,
        behavior: 'smooth'
    });
});
// 3. Logika Formulir Kontak dengan Validasi dan Modal Konfirmasi
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('collaborationForm');
    const modal = document.getElementById('customModal');
    const previewArea = document.getElementById('previewData');
    const confirmBtn = document.getElementById('confirmBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    if (form) {
        const nameInput = document.getElementById('userName');
        const emailInput = document.getElementById('userEmail');
        const messageInput = document.getElementById('userMessage');
        const submitBtn = document.getElementById('submitBtn');

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;

            // Validasi Nama
            if (nameInput.value.trim() === "") {
                showError('nameError', nameInput);
                isValid = false;
            } else {
                hideError('nameError', nameInput);
            }

            // Validasi Email
            const emailValue = emailInput.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const emailErrorEl = document.getElementById('emailError');

            if (emailValue === "") {
                emailErrorEl.textContent = "Email wajib diisi ya!"; // Pesan jika kosong
                showError('emailError', emailInput);
                isValid = false;
            } else if (!emailPattern.test(emailValue)) {
                emailErrorEl.textContent = "Format email salah (contoh: nama@email.com)"; // Pesan jika format salah
                showError('emailError', emailInput);
                isValid = false;
            } else {
                hideError('emailError', emailInput);
            }

            // Validasi Kategori
            const categoryInput = document.getElementById('projectCategory');
            if (categoryInput.value === "" || categoryInput.value === "pilih") {
                const categoryErrorEl = document.getElementById('categoryError');
                if (categoryErrorEl) {
                    categoryErrorEl.textContent = "Pilih kategori project dulu ya!";
                }
                showError('categoryError', categoryInput);
                isValid = false;
            } else {
                hideError('categoryError', categoryInput);
            }

            // Validasi Pesan
            if (messageInput.value.trim() === "") {
                showError('messageError', messageInput);
                isValid = false;
            } else {
                hideError('messageError', messageInput);
            }


            if (isValid) {
                previewArea.innerHTML = `
                    <div class="preview-content-text">
                        <p><strong>Konfirmasi:</strong> Semua data sudah benar. Pesan akan dikirim!</p>
                        <hr class="preview-divider">
                        <p class="preview-detail">Nama: ${nameInput.value}</p>
                        <p class="preview-detail">Email: ${emailInput.value}</p>
                    </div>
                `;
                modal.classList.add('is-visible');
            } else {
                submitBtn.innerHTML = "Lengkapi Form Dulu!";
                setTimeout(() => { submitBtn.innerHTML = "Kirim Pesan"; }, 2000);
            }
        });

        // Tombol di dalam modal
        confirmBtn.onclick = () => { form.submit(); };
        cancelBtn.onclick = () => { modal.classList.remove('is-visible'); };

        // Real-time feedback
        [nameInput, emailInput, messageInput].forEach(input => {
            input.addEventListener('input', function () {
                const errorId = this.id.replace('user', '').toLowerCase() + 'Error';
                hideError(errorId, this);
            });
        });
    }
});

function showError(id, element) {
    const errorEl = document.getElementById(id);
    if (errorEl) errorEl.style.display = "block";
    element.classList.add('shake');
    setTimeout(() => element.classList.remove('shake'), 300);
}

function hideError(id, element) {
    const errorEl = document.getElementById(id);
    if (errorEl) errorEl.style.display = "none";
}