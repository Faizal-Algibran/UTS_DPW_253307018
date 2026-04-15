// Toast Notification System
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    
    toast.textContent = message;
    toast.className = 'toast ' + type;
    
    // Show dengan animasi
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Hide setelah 3 detik
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Form Validation dan Submission
document.addEventListener('DOMContentLoaded', function() {
    const btnSubmit = document.getElementById('btnSubmit');
    const form = document.getElementById('registrationForm');
    
    if (btnSubmit) {
        btnSubmit.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Ambil semua nilai input
            const nama = document.getElementById('nama')?.value.trim();
            const nik = document.getElementById('nik')?.value.trim();
            const gelombang = document.getElementById('gelombang')?.value;
            const jalur = document.getElementById('jalur')?.value;
            const tempatLahir = document.getElementById('tempat_lahir')?.value.trim();
            const tanggalLahir = document.getElementById('tanggal_lahir')?.value;
            const namaOrtu = document.getElementById('nama_ortu')?.value.trim();
            const telepon = document.getElementById('telepon')?.value.trim();
            const alamat = document.getElementById('alamat')?.value.trim();
            
            // Cek field yang wajib diisi
            const requiredFields = [
                { value: nama, name: 'Nama Lengkap' },
                { value: nik, name: 'NIK' },
                { value: gelombang, name: 'Gelombang' },
                { value: jalur, name: 'Jalur Pendaftaran' }
            ];
            
            for (let field of requiredFields) {
                if (!field.value) {
                    showToast(`❌ ${field.name} wajib diisi!`, 'error');
                    return;
                }
            }
            
            // Validasi NIK harus 16 digit
            if (nik.length !== 16) {
                showToast('❌ NIK harus tepat 16 digit!', 'error');
                return;
            }
            
            // Validasi NIK hanya angka
            if (!/^\d{16}$/.test(nik)) {
                showToast('❌ NIK hanya boleh berisi angka!', 'error');
                return;
            }
            
            // Validasi nomor telepon (minimal 10 digit)
            if (telepon && telepon.length < 10) {
                showToast('❌ Nomor telepon tidak valid!', 'error');
                return;
            }
            
            // Jika semua validasi lolos
            showToast('✅ Pendaftaran berhasil dikirim! Silakan cek WhatsApp untuk konfirmasi.', 'success');
            
            // Reset form setelah 1.5 detik
            setTimeout(() => {
                form.reset();
            }, 1500);
        });
    }
    
    // Animasi smooth scroll untuk nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Tambahkan efek parallax sederhana pada header
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.animated-header');
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
});