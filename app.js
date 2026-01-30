// State Management
let currentUser = null;
let currentSection = 'home';
let currentAdminSection = null;

// Dummy Data
const dummyBerita = [
    {
        id: 1,
        judul: "Upacara Bendera Hari Kemerdekaan RI",
        konten: "SMP PGRI 3 Bogor mengadakan upacara bendera dalam rangka memperingati Hari Kemerdekaan Republik Indonesia ke-79. Acara diikuti oleh seluruh siswa, guru, dan staf sekolah.",
        gambar: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
        tanggal: "17 Agustus 2024",
        status: "published"
    },
    {
        id: 2,
        judul: "Kegiatan Pramuka: Perkemahan Jumat-Sabtu",
        konten: "Unit Pramuka SMP PGRI 3 Bogor mengadakan perkemahan selama dua hari di Bumi Perkemahan Cibubur. Kegiatan ini bertujuan untuk melatih kemandirian dan kerja sama tim.",
        gambar: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800",
        tanggal: "15 Agustus 2024",
        status: "published"
    },
    {
        id: 3,
        judul: "Lomba Olimpiade Matematika Tingkat Kota",
        konten: "Siswa SMP PGRI 3 Bogor berhasil meraih juara 2 dalam Lomba Olimpiade Matematika tingkat Kota Bogor. Prestasi ini membanggakan seluruh warga sekolah.",
        gambar: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800",
        tanggal: "10 Agustus 2024",
        status: "published"
    }
];

const dummyGaleri = [
    {
        id: 1,
        judul: "Gedung Sekolah",
        gambar: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600",
        status: "published"
    },
    {
        id: 2,
        judul: "Laboratorium Komputer",
        gambar: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
        status: "published"
    },
    {
        id: 3,
        judul: "Perpustakaan",
        gambar: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600",
        status: "published"
    },
    {
        id: 4,
        judul: "Lapangan Olahraga",
        gambar: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600",
        status: "published"
    },
    {
        id: 5,
        judul: "Aula Serbaguna",
        gambar: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600",
        status: "published"
    },
    {
        id: 6,
        judul: "Kantin Sekolah",
        gambar: "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=600",
        status: "published"
    }
];

const dummyEkskul = [
    { id: 1, nama: "Pramuka", deskripsi: "Mengembangkan karakter dan kepemimpinan" },
    { id: 2, nama: "Paskibra", deskripsi: "Latihan baris-berbaris dan upacara" },
    { id: 3, nama: "Futsal", deskripsi: "Olahraga sepak bola dalam ruangan" },
    { id: 4, nama: "Basket", deskripsi: "Olahraga bola basket" },
    { id: 5, nama: "Pencak Silat", deskripsi: "Seni bela diri tradisional" },
    { id: 6, nama: "Paduan Suara", deskripsi: "Latihan menyanyi bersama" },
    { id: 7, nama: "Teater", deskripsi: "Seni peran dan drama" },
    { id: 8, nama: "English Club", deskripsi: "Klub bahasa Inggris" },
    { id: 9, nama: "KIR (Karya Ilmiah Remaja)", deskripsi: "Penelitian dan karya ilmiah" }
];

let adminBerita = [...dummyBerita];
let adminGaleri = [...dummyGaleri];
let adminAcara = [
    {
        id: 1,
        nama: "Ujian Tengah Semester",
        tanggalMulai: "2024-09-15",
        tanggalSelesai: "2024-09-22",
        deskripsi: "Ujian Tengah Semester untuk semua kelas"
    },
    {
        id: 2,
        nama: "Porseni Sekolah",
        tanggalMulai: "2024-10-01",
        tanggalSelesai: "2024-10-05",
        deskripsi: "Pekan Olahraga dan Seni tingkat sekolah"
    }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderBerita();
    renderGaleri();
    renderEkskul();
    renderUserBerita();
    renderUserGaleri();
    renderUserAcara();
    renderAdminGaleri();
    renderAdminBerita();
    renderAdminAcara();
    lucide.createIcons();
});

// Navigation Functions
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        if (section.id !== 'home') {
            section.classList.add('hidden');
        }
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        currentSection = sectionId;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Update active nav item
    updateActiveNav();
}

function updateActiveNav() {
    const navItems = document.querySelectorAll('#mainNavbar a');
    navItems.forEach(item => {
        item.classList.remove('text-yellow-400');
    });
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
}

// Login Functions
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.remove('hidden');
    lucide.createIcons();
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.add('hidden');
}

function login(role) {
    currentUser = role;
    closeLoginModal();
    
    if (role === 'admin') {
        // Hide main content
        document.getElementById('mainContent').classList.add('hidden');
        document.getElementById('mainNavbar').classList.add('hidden');
        document.getElementById('userDashboard').classList.add('hidden');
        
        // Show admin dashboard
        document.getElementById('adminDashboard').classList.remove('hidden');
        
        // Show first admin section
        showAdminSection('galeri-admin');
    } else {
        // Hide main content
        document.getElementById('mainContent').classList.add('hidden');
        document.getElementById('mainNavbar').classList.add('hidden');
        document.getElementById('adminDashboard').classList.add('hidden');

        // Show user dashboard
        document.getElementById('userDashboard').classList.remove('hidden');
        showUserSection('user-home');
    }
}

function logout() {
    currentUser = null;
    
    // Hide admin dashboard
    document.getElementById('adminDashboard').classList.add('hidden');
    document.getElementById('userDashboard').classList.add('hidden');
    
    // Show main content
    document.getElementById('mainContent').classList.remove('hidden');
    document.getElementById('mainNavbar').classList.remove('hidden');
    
    // Reset to home
    showSection('home');
}

// Admin Navigation
function showAdminSection(sectionId) {
    // Hide all admin sections
    const adminSections = document.querySelectorAll('.admin-section');
    adminSections.forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        currentAdminSection = sectionId;
    }
    
    // Update active nav item
    const navItems = document.querySelectorAll('.admin-nav-item');
    navItems.forEach(item => {
        item.classList.remove('bg-gray-700');
    });
    
    // Highlight active item based on sectionId
    const navMap = {
        'galeri-admin': 0,
        'berita-admin': 1,
        'kalender-admin': 2,
        'pengguna-admin': 3,
        'pengaturan-admin': 4
    };
    if (navMap[sectionId] !== undefined) {
        navItems[navMap[sectionId]]?.classList.add('bg-gray-700');
    }
    
    lucide.createIcons();
}

// User Dashboard Navigation
function showUserSection(sectionId) {
    const sections = document.querySelectorAll('.user-section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });

    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.remove('hidden');
    }

    const navItems = document.querySelectorAll('.user-nav-item');
    navItems.forEach(item => item.classList.remove('bg-gray-700'));

    const navMap = {
        'user-home': 0,
        'user-berita': 1,
        'user-galeri': 2,
        'user-kalender': 3,
        'user-profil': 4
    };
    if (navMap[sectionId] !== undefined) {
        navItems[navMap[sectionId]]?.classList.add('bg-gray-700');
    }

    lucide.createIcons();
}

// Render Functions
function renderBerita() {
    const container = document.getElementById('beritaContainer');
    if (!container) return;
    
    container.innerHTML = dummyBerita.map(berita => `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
            <img src="${berita.gambar}" alt="${berita.judul}" class="w-full h-48 object-cover">
            <div class="p-6">
                <span class="text-sm text-gray-500">${berita.tanggal}</span>
                <h3 class="text-xl font-bold text-blue-900 mt-2 mb-3">${berita.judul}</h3>
                <p class="text-gray-700 mb-4">${berita.konten.substring(0, 150)}...</p>
                <a href="#" onclick="showSection('berita'); return false;" class="text-yellow-400 font-semibold hover:text-yellow-500">
                    Baca Selengkapnya →
                </a>
            </div>
        </div>
    `).join('');
}

function renderGaleri() {
    const container = document.getElementById('galeriContainer');
    if (!container) return;
    
    container.innerHTML = dummyGaleri.map(foto => `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
            <img src="${foto.gambar}" alt="${foto.judul}" class="w-full h-64 object-cover">
            <div class="p-4">
                <h3 class="font-semibold text-blue-900">${foto.judul}</h3>
            </div>
        </div>
    `).join('');
}

function renderEkskul() {
    const container = document.getElementById('ekskulContainer');
    if (!container) return;
    
    container.innerHTML = dummyEkskul.map(ekskul => `
        <div class="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <div class="flex items-center mb-3">
                <div class="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mr-4">
                    <i data-lucide="activity" class="w-6 h-6 text-blue-900"></i>
                </div>
                <h3 class="text-xl font-bold text-blue-900">${ekskul.nama}</h3>
            </div>
            <p class="text-gray-700">${ekskul.deskripsi}</p>
        </div>
    `).join('');
    
    lucide.createIcons();
}

// User Portal Render Functions
function renderUserBerita() {
    const container = document.getElementById('userBeritaContainer');
    if (!container) return;

    container.innerHTML = dummyBerita.map(berita => `
        <div class="bg-white rounded-lg shadow p-4">
            <h3 class="text-lg font-semibold text-blue-900 mb-1">${berita.judul}</h3>
            <p class="text-xs text-gray-500 mb-2">${berita.tanggal}</p>
            <p class="text-gray-700 text-sm mb-2">${berita.konten.substring(0, 180)}...</p>
            <span class="inline-flex items-center text-xs text-blue-700">
                <i data-lucide="info" class="w-4 h-4 mr-1"></i>
                Informasi ini bersifat contoh (dummy)
            </span>
        </div>
    `).join('');

    lucide.createIcons();
}

function renderUserGaleri() {
    const container = document.getElementById('userGaleriContainer');
    if (!container) return;

    container.innerHTML = dummyGaleri.map(foto => `
        <div class="bg-white rounded-lg shadow overflow-hidden">
            <img src="${foto.gambar}" alt="${foto.judul}" class="w-full h-40 object-cover">
            <div class="p-3">
                <h4 class="text-sm font-semibold text-blue-900">${foto.judul}</h4>
            </div>
        </div>
    `).join('');
}

function renderUserAcara() {
    const container = document.getElementById('userAcaraContainer');
    if (!container) return;

    container.innerHTML = adminAcara.map(acara => `
        <div class="bg-white rounded-lg shadow p-4">
            <h3 class="text-lg font-semibold text-blue-900 mb-1">${acara.nama}</h3>
            <p class="text-xs text-gray-500 mb-2">
                ${formatDate(acara.tanggalMulai)} ${acara.tanggalSelesai ? '- ' + formatDate(acara.tanggalSelesai) : ''}
            </p>
            <p class="text-gray-700 text-sm">${acara.deskripsi}</p>
        </div>
    `).join('');
}

// Admin Render Functions
function renderAdminGaleri() {
    const container = document.getElementById('adminGaleriContainer');
    if (!container) return;
    
    container.innerHTML = adminGaleri.map(foto => `
        <div class="border rounded-lg p-4">
            <img src="${foto.gambar}" alt="${foto.judul}" class="w-full h-48 object-cover rounded mb-3">
            <h4 class="font-semibold mb-2">${foto.judul}</h4>
            <div class="flex space-x-2">
                <button onclick="editFoto(${foto.id})" class="flex-1 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                    Edit
                </button>
                <button onclick="hapusFoto(${foto.id})" class="flex-1 bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                    Hapus
                </button>
                <button onclick="togglePublishFoto(${foto.id})" class="flex-1 ${foto.status === 'published' ? 'bg-green-600' : 'bg-gray-600'} text-white px-3 py-1 rounded text-sm hover:opacity-80">
                    ${foto.status === 'published' ? 'Published' : 'Draft'}
                </button>
            </div>
        </div>
    `).join('');
}

function renderAdminBerita() {
    const container = document.getElementById('adminBeritaContainer');
    if (!container) return;
    
    container.innerHTML = adminBerita.map(berita => `
        <div class="border rounded-lg p-4 mb-4">
            <div class="flex items-start justify-between">
                <div class="flex-1">
                    <h4 class="font-bold text-lg mb-2">${berita.judul}</h4>
                    <p class="text-gray-600 text-sm mb-2">${berita.tanggal}</p>
                    <p class="text-gray-700 mb-3">${berita.konten.substring(0, 100)}...</p>
                    <span class="inline-block ${berita.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'} px-2 py-1 rounded text-sm">
                        ${berita.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                </div>
                <div class="ml-4 flex flex-col space-y-2">
                    <button onclick="editBerita(${berita.id})" class="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
                        Edit
                    </button>
                    <button onclick="previewBeritaById(${berita.id})" class="bg-purple-600 text-white px-4 py-2 rounded text-sm hover:bg-purple-700">
                        Preview
                    </button>
                    <button onclick="togglePublishBerita(${berita.id})" class="${berita.status === 'published' ? 'bg-yellow-600' : 'bg-green-600'} text-white px-4 py-2 rounded text-sm hover:opacity-80">
                        ${berita.status === 'published' ? 'Arsip' : 'Publish'}
                    </button>
                    <button onclick="hapusBerita(${berita.id})" class="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700">
                        Hapus
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderAdminAcara() {
    const container = document.getElementById('adminAcaraContainer');
    if (!container) return;
    
    container.innerHTML = adminAcara.map(acara => `
        <div class="border rounded-lg p-4 mb-4">
            <div class="flex items-start justify-between">
                <div class="flex-1">
                    <h4 class="font-bold text-lg mb-2">${acara.nama}</h4>
                    <p class="text-gray-600 text-sm mb-2">
                        ${formatDate(acara.tanggalMulai)} ${acara.tanggalSelesai ? '- ' + formatDate(acara.tanggalSelesai) : ''}
                    </p>
                    <p class="text-gray-700">${acara.deskripsi}</p>
                </div>
                <div class="ml-4">
                    <button onclick="editAcara(${acara.id})" class="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 mb-2 block w-full">
                        Edit
                    </button>
                    <button onclick="hapusAcara(${acara.id})" class="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 block w-full">
                        Hapus
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Form Handlers
function handleContactSubmit(event) {
    event.preventDefault();
    alert('Terima kasih! Pesan Anda telah dikirim. Kami akan menghubungi Anda segera.');
    event.target.reset();
}

function handleUploadFoto(event) {
    event.preventDefault();
    const judul = document.getElementById('fotoJudul').value;
    const file = document.getElementById('fotoFile').files[0];
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const newFoto = {
                id: adminGaleri.length + 1,
                judul: judul,
                gambar: e.target.result,
                status: 'draft'
            };
            adminGaleri.push(newFoto);
            renderAdminGaleri();
            alert('Foto berhasil diupload!');
            event.target.reset();
        };
        reader.readAsDataURL(file);
    }
}

function handleCreateBerita(event) {
    event.preventDefault();
    const judul = document.getElementById('beritaJudul').value;
    const konten = document.getElementById('beritaKonten').value;
    const gambar = document.getElementById('beritaGambar').value || 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800';
    
    const newBerita = {
        id: adminBerita.length + 1,
        judul: judul,
        konten: konten,
        gambar: gambar,
        tanggal: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
        status: 'draft'
    };
    
    adminBerita.push(newBerita);
    renderAdminBerita();
    alert('Berita berhasil disimpan sebagai draft!');
    event.target.reset();
}

function handleTambahAcara(event) {
    event.preventDefault();
    const nama = document.getElementById('acaraNama').value;
    const tanggalMulai = document.getElementById('acaraTanggalMulai').value;
    const tanggalSelesai = document.getElementById('acaraTanggalSelesai').value;
    const deskripsi = document.getElementById('acaraDeskripsi').value;
    
    const newAcara = {
        id: adminAcara.length + 1,
        nama: nama,
        tanggalMulai: tanggalMulai,
        tanggalSelesai: tanggalSelesai || tanggalMulai,
        deskripsi: deskripsi
    };
    
    adminAcara.push(newAcara);
    renderAdminAcara();
    alert('Acara berhasil ditambahkan!');
    event.target.reset();
}

// Admin Action Functions
function editFoto(id) {
    const foto = adminGaleri.find(f => f.id === id);
    if (foto) {
        const newJudul = prompt('Edit judul foto:', foto.judul);
        if (newJudul) {
            foto.judul = newJudul;
            renderAdminGaleri();
        }
    }
}

function hapusFoto(id) {
    if (confirm('Apakah Anda yakin ingin menghapus foto ini?')) {
        adminGaleri = adminGaleri.filter(f => f.id !== id);
        renderAdminGaleri();
    }
}

function togglePublishFoto(id) {
    const foto = adminGaleri.find(f => f.id === id);
    if (foto) {
        foto.status = foto.status === 'published' ? 'draft' : 'published';
        renderAdminGaleri();
    }
}

function editBerita(id) {
    const berita = adminBerita.find(b => b.id === id);
    if (berita) {
        document.getElementById('beritaJudul').value = berita.judul;
        document.getElementById('beritaKonten').value = berita.konten;
        document.getElementById('beritaGambar').value = berita.gambar;
        
        // Scroll to form
        document.getElementById('berita-admin').scrollIntoView({ behavior: 'smooth' });
        
        // Update form submit handler temporarily
        const form = document.querySelector('#berita-admin form');
        const oldHandler = form.onsubmit;
        form.onsubmit = function(e) {
            e.preventDefault();
            berita.judul = document.getElementById('beritaJudul').value;
            berita.konten = document.getElementById('beritaKonten').value;
            berita.gambar = document.getElementById('beritaGambar').value;
            renderAdminBerita();
            alert('Berita berhasil diupdate!');
            form.reset();
            form.onsubmit = oldHandler;
        };
    }
}

function previewBerita() {
    const judul = document.getElementById('beritaJudul').value;
    const konten = document.getElementById('beritaKonten').value;
    const gambar = document.getElementById('beritaGambar').value || 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800';
    
    if (!judul || !konten) {
        alert('Silakan isi judul dan konten terlebih dahulu!');
        return;
    }
    
    const modal = document.getElementById('previewBeritaModal');
    const content = document.getElementById('previewBeritaContent');
    
    content.innerHTML = `
        <img src="${gambar}" alt="${judul}" class="w-full h-64 object-cover rounded-lg mb-4">
        <h2 class="text-3xl font-bold text-blue-900 mb-4">${judul}</h2>
        <div class="text-gray-700 whitespace-pre-wrap">${konten}</div>
    `;
    
    modal.classList.remove('hidden');
    lucide.createIcons();
}

function previewBeritaById(id) {
    const berita = adminBerita.find(b => b.id === id);
    if (berita) {
        const modal = document.getElementById('previewBeritaModal');
        const content = document.getElementById('previewBeritaContent');
        
        content.innerHTML = `
            <img src="${berita.gambar}" alt="${berita.judul}" class="w-full h-64 object-cover rounded-lg mb-4">
            <h2 class="text-3xl font-bold text-blue-900 mb-4">${berita.judul}</h2>
            <p class="text-gray-500 mb-4">${berita.tanggal}</p>
            <div class="text-gray-700 whitespace-pre-wrap">${berita.konten}</div>
        `;
        
        modal.classList.remove('hidden');
        lucide.createIcons();
    }
}

function closePreviewBerita() {
    const modal = document.getElementById('previewBeritaModal');
    modal.classList.add('hidden');
}

function publishBerita() {
    const judul = document.getElementById('beritaJudul').value;
    const konten = document.getElementById('beritaKonten').value;
    
    if (!judul || !konten) {
        alert('Silakan isi judul dan konten terlebih dahulu!');
        return;
    }
    
    const gambar = document.getElementById('beritaGambar').value || 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800';
    
    const newBerita = {
        id: adminBerita.length + 1,
        judul: judul,
        konten: konten,
        gambar: gambar,
        tanggal: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
        status: 'published'
    };
    
    adminBerita.push(newBerita);
    renderAdminBerita();
    alert('Berita berhasil dipublish!');
    document.querySelector('#berita-admin form').reset();
}

function togglePublishBerita(id) {
    const berita = adminBerita.find(b => b.id === id);
    if (berita) {
        if (berita.status === 'published') {
            if (confirm('Apakah Anda yakin ingin mengarsipkan berita ini?')) {
                berita.status = 'archived';
                renderAdminBerita();
            }
        } else {
            berita.status = 'published';
            renderAdminBerita();
            alert('Berita berhasil dipublish!');
        }
    }
}

function hapusBerita(id) {
    if (confirm('Apakah Anda yakin ingin menghapus berita ini?')) {
        adminBerita = adminBerita.filter(b => b.id !== id);
        renderAdminBerita();
    }
}

function editAcara(id) {
    const acara = adminAcara.find(a => a.id === id);
    if (acara) {
        document.getElementById('acaraNama').value = acara.nama;
        document.getElementById('acaraTanggalMulai').value = acara.tanggalMulai;
        document.getElementById('acaraTanggalSelesai').value = acara.tanggalSelesai;
        document.getElementById('acaraDeskripsi').value = acara.deskripsi;
        
        // Scroll to form
        document.getElementById('kalender-admin').scrollIntoView({ behavior: 'smooth' });
        
        // Update form submit handler temporarily
        const form = document.querySelector('#kalender-admin form');
        const oldHandler = form.onsubmit;
        form.onsubmit = function(e) {
            e.preventDefault();
            acara.nama = document.getElementById('acaraNama').value;
            acara.tanggalMulai = document.getElementById('acaraTanggalMulai').value;
            acara.tanggalSelesai = document.getElementById('acaraTanggalSelesai').value;
            acara.deskripsi = document.getElementById('acaraDeskripsi').value;
            renderAdminAcara();
            alert('Acara berhasil diupdate!');
            form.reset();
            form.onsubmit = oldHandler;
        };
    }
}

function hapusAcara(id) {
    if (confirm('Apakah Anda yakin ingin menghapus acara ini?')) {
        adminAcara = adminAcara.filter(a => a.id !== id);
        renderAdminAcara();
    }
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Close modals when clicking outside
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const previewModal = document.getElementById('previewBeritaModal');
    
    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === previewModal) {
        closePreviewBerita();
    }
}
