// ============================================
// JAVASCRIPT UNTUK WEBSITE RUANG AI
// ============================================

// Fungsi umum untuk semua halaman
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll untuk navigasi internal
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Demo interaktif untuk selektor CSS (jika ada di halaman)
    const selectorCards = document.querySelectorAll('.selector-card');
    selectorCards.forEach(card => {
        card.addEventListener('click', function() {
            const selectorType = this.querySelector('h4')?.textContent || 'Selektor CSS';
            alert(`Contoh selektor CSS: ${selectorType}\nLihat implementasinya di kode CSS website ini.`);
        });
    });
    
    // Update tahun di footer
    const tahun = new Date().getFullYear();
    const copyrightElements = document.querySelectorAll('.copyright p');
    copyrightElements.forEach(element => {
        if(element.textContent.includes('2024')) {
            element.innerHTML = element.innerHTML.replace('2024', tahun);
        }
    });
    
    // Highlight menu aktif berdasarkan halaman
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        
        // Reset semua active class
        link.classList.remove('active');
        
        // Set active class berdasarkan halaman saat ini
        if(linkHref === currentPage) {
            link.classList.add('active');
        }
        
        // Untuk halaman index.html (home sederhana)
        if(currentPage === 'index.html' && linkHref === 'index.html') {
            link.classList.add('active');
        }
        
        // Untuk halaman home.html (konten asli)
        if(currentPage === 'home.html' && linkHref === 'home.html') {
            link.classList.add('active');
        }
    });
    
    // Animasi tambahan untuk elemen AI
    const aiNodes = document.querySelectorAll('.ai-node');
    aiNodes.forEach((node, index) => {
        node.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Console log untuk pengembang
    console.log('Website "Ruang AI" - Media edukasi AI menggunakan HTML/CSS');
    console.log('Struktur: Multi-page website dengan navigasi lengkap');
    console.log('Halaman: index.html, home.html, about.html, contact.html');
});

// Fungsi untuk demo sederhana (jika ada di halaman)
function showAIDemo() {
    const demoBox = document.createElement('div');
    demoBox.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 2rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1001;
        max-width: 500px;
        width: 90%;
    `;
    
    demoBox.innerHTML = `
        <h3 style="color: #3b82f6; margin-bottom: 1rem;">Demo: Neural Network Sederhana</h3>
        <p>Ini adalah simulasi sederhana bagaimana neural network memproses informasi:</p>
        <div style="display: flex; justify-content: center; margin: 1.5rem 0;">
            <div style="width: 50px; height: 50px; background: #3b82f6; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; margin: 0 10px;">Input</div>
            <div style="width: 50px; height: 50px; background: #8b5cf6; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; margin: 0 10px;">Hidden</div>
            <div style="width: 50px; height: 50px; background: #10b981; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; margin: 0 10px;">Output</div>
        </div>
        <p>Neural network meniru cara otak manusia bekerja dengan neuron yang saling terhubung.</p>
        <button onclick="this.parentElement.remove()" style="background: #ef4444; color: white; border: none; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer; margin-top: 1rem;">Tutup Demo</button>
    `;
    
    document.body.appendChild(demoBox);
}

// Fungsi untuk dark mode toggle (opsional)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    if(document.body.classList.contains('dark-mode')) {
        document.body.style.backgroundColor = '#1a1a1a';
        document.body.style.color = '#f0f0f0';
    } else {
        document.body.style.backgroundColor = '';
        document.body.style.color = '';
    }
}