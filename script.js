// Sayfadaki elementleri izleyecek bir Gözlemci (Observer) oluşturuyoruz
const gozlemci = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // Eğer element ekranda görünür hale geldiyse
        if (entry.isIntersecting) {
            entry.target.classList.add('goster');
        } else {
            // Eğer ekrandan çıkarsa tekrar gizlensin (sürekli animasyon için)
            entry.target.classList.remove('goster'); 
        }
    });
});

// Animasyon eklemek istediğimiz tüm gizli elementleri seçip gözlemciye veriyoruz
const gizliElementler = document.querySelectorAll('.gizli, .soldan-gizli, .sagdan-gizli');
gizliElementler.forEach((el) => gozlemci.observe(el));