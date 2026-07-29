// Mototrip Main Script - Integrated with simulated DB
document.addEventListener('DOMContentLoaded', () => {
    // 1. REGISTRATION LOGIC
    const regForm = document.getElementById('registrationForm');
    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const repeatPassword = document.getElementById('repeatPassword').value;
            const terms = document.getElementById('terms').checked;

            if (password !== repeatPassword) {
                alert('Hasła nie są takie same!');
                return;
            }
            if (!terms) {
                alert('Musisz zaakceptować regulamin!');
                return;
            }

            // Save to DB
            const userData = { username, email, password, bike: 'Nieustawiony', location: 'Nieustawiona' };
            DB.register(userData);

            alert('Rejestracja pomyślna!');
            window.location.href = 'home.html';
        });
    }

    // Social Login Simulation
    const socialButtons = document.querySelectorAll('.btn-social');
    if (socialButtons) {
        socialButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                let provider = 'zewnętrznego dostawcy';
                if (btn.classList.contains('google')) provider = 'Google';
                if (btn.classList.contains('facebook')) provider = 'Facebook';
                if (btn.classList.contains('apple')) provider = 'Apple';
                
                // Simulate OAuth process
                alert(`Trwa przekierowanie do logowania przez ${provider}...\n\nOpcja ta wymaga podpięcia prawdziwego serwera (np. Passport.js na Node.js).`);
            });
        });
    }

    // 2. DASHBOARD / LIST RENDERING
    const routeContainer = document.getElementById('routeContainer');
    if (routeContainer) {
        const trips = DB.getItems('trips');
        routeContainer.innerHTML = trips.map(trip => `
            <div class="route-card" onclick="window.location.href='details.html?type=trips&id=${trip.id}'">
                <img src="${trip.image}" alt="${trip.title}">
                <div class="card-overlay">
                    <p class="card-tag">${trip.tag || 'TRASA'}</p>
                    <h3 class="card-name">${trip.title}</h3>
                </div>
            </div>
        `).join('');
    }

    const newsContainer = document.getElementById('newsContainer');
    if (newsContainer) {
        const news = DB.getItems('news');
        newsContainer.innerHTML = news.map(item => `
            <div class="news-card" onclick="window.location.href='details.html?type=news&id=${item.id}'">
                <img src="${item.image}" alt="${item.title}">
                <div class="card-overlay">
                    <span class="card-tag">${item.category}</span>
                    <h3 class="card-name">${item.title}</h3>
                    <p style="color: #666; font-size: 0.8rem; margin-top: 5px;">${item.date}</p>
                </div>
            </div>
        `).join('');
    }

    const ralliesGrid = document.getElementById('ralliesGrid');
    if (ralliesGrid) {
        const rallies = DB.getItems('rallies');
        ralliesGrid.innerHTML = rallies.map(rally => `
            <div class="route-card" onclick="window.location.href='details.html?type=rallies&id=${rally.id}'">
                <img src="${rally.image}" alt="${rally.title}">
                <div class="card-overlay">
                    <p class="card-tag">ZLOT</p>
                    <h3 class="card-name">${rally.title}</h3>
                    <p style="color: white; font-size: 0.8rem;">${rally.date}</p>
                </div>
            </div>
        `).join('');
    }

    // 3. PROFILE DATA PERSISTENCE
    const profileName = document.getElementById('profileName');
    const profileBike = document.getElementById('profileBike');
    const profileLocation = document.getElementById('profileLocation');
    const currentUser = DB.getCurrentUser();

    if (currentUser) {
        if (profileName) profileName.innerText = currentUser.username;
        if (profileBike) profileBike.innerText = currentUser.bike;
        if (profileLocation) profileLocation.innerText = currentUser.location;

        const editName = document.getElementById('editName');
        const editBike = document.getElementById('editBike');
        const editLocation = document.getElementById('editLocation');
        if (editName) editName.value = currentUser.username;
        if (editBike) editBike.value = currentUser.bike;
        if (editLocation) editLocation.value = currentUser.location;
    }

    // 4. DATA SAVING
    const saveProfileBtn = document.querySelector('.btn-save-profile');
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', () => {
            const updatedData = {
                username: document.getElementById('editName').value,
                bike: document.getElementById('editBike').value,
                location: document.getElementById('editLocation').value
            };
            DB.updateUser(updatedData);
            alert('Profil zaktualizowany!');
            window.location.href = 'profile.html';
        });
    }

    const zlotForm = document.getElementById('zlotForm');
    if (zlotForm) {
        zlotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newZlot = {
                title: document.getElementById('zlotName').value,
                date: document.getElementById('zlotDate').value,
                location: document.getElementById('zlotLocation').value,
                description: document.getElementById('zlotDesc').value,
                image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80"
            };
            DB.addItem('rallies', newZlot);
            alert('Zlot dodany i zapisany w bazie!');
            window.location.href = 'zloty.html';
        });
    }

    const tripForm = document.querySelector('.add-trip-form');
    if (tripForm) {
        const btn = tripForm.querySelector('.btn-submit-trip');
        btn.addEventListener('click', () => {
            const newTrip = {
                title: tripForm.querySelector('input[type="text"]').value,
                date: tripForm.querySelector('input[type="date"]').value,
                description: tripForm.querySelector('textarea').value,
                image: "https://images.unsplash.com/photo-1509439581779-6298f65eb151?auto=format&fit=crop&w=600&q=80",
                author: currentUser ? currentUser.username : 'Gosc'
            };
            DB.addItem('trips', newTrip);
            alert('Wyprawa dodana!');
            window.location.href = 'home.html';
        });
    }

    const newsForm = document.querySelector('.add-news-form');
    if (newsForm) {
        const btn = newsForm.querySelector('.btn-submit-news');
        btn.addEventListener('click', () => {
            const newNews = {
                title: newsForm.querySelector('input[type="text"]').value,
                category: newsForm.querySelector('select').value,
                content: newsForm.querySelector('textarea').value,
                date: new Date().toISOString().split('T')[0],
                image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=600&q=80"
            };
            DB.addItem('news', newNews);
            alert('News dodany!');
            window.location.href = 'home.html';
        });
    }

    // Dropdown toggle logic
    const dropdownTrigger = document.getElementById('addDropdownTrigger');
    const dropdownMenu = document.getElementById('addDropdownMenu');

    if (dropdownTrigger && dropdownMenu) {
        // Toggle menu open/closed on trigger click
        dropdownTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.classList.toggle('show');
        });

        // Prevent clicks inside the menu from closing it via the document handler
        // The inline onclick on each .dropdown-item will still fire and navigate correctly
        dropdownMenu.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        // Close when clicking anywhere outside the dropdown
        document.addEventListener('click', () => {
            dropdownMenu.classList.remove('show');
        });
    }

    // Settings Logic
    const editProfileSetting = document.getElementById('editProfileSetting');
    if (editProfileSetting) {
        editProfileSetting.addEventListener('click', () => {
            window.location.href = 'edit-profile.html';
        });
    }

    const changePasswordSetting = document.getElementById('changePasswordSetting');
    if (changePasswordSetting) {
        changePasswordSetting.addEventListener('click', () => {
            const newPassword = prompt('Wprowadź nowe hasło:');
            if (newPassword) {
                const currentUser = DB.getCurrentUser();
                if (currentUser) {
                    DB.updateUser({ password: newPassword });
                    alert('Hasło zostało zmienione!');
                } else {
                    alert('Zmieniono hasło pomyślnie!');
                }
            }
        });
    }

    // Liked and Shared logic in profile
    const likedBtn = document.getElementById('likedBtn');
    const sharedBtn = document.getElementById('sharedBtn');
    const displayArea = document.getElementById('targetDisplayArea');

    if (likedBtn && displayArea) {
        likedBtn.addEventListener('click', () => {
            const trips = DB.getItems('trips').slice(0, 2);
            const rallies = DB.getItems('rallies').slice(0, 1);
            const items = [...trips, ...rallies];
            displayArea.innerHTML = items.map(item => `
                <div class="route-card" onclick="window.location.href='details.html?type=${item.tag ? 'trips' : 'rallies'}&id=${item.id}'" style="height: 200px;">
                    <img src="${item.image}" alt="${item.title}" style="height: 100%; object-fit: cover;">
                    <div class="card-overlay">
                        <p class="card-tag">POLUBIONE</p>
                        <h3 class="card-name">${item.title}</h3>
                    </div>
                </div>
            `).join('');
        });
    }

    if (sharedBtn && displayArea) {
        sharedBtn.addEventListener('click', () => {
            const news = DB.getItems('news').slice(0, 2);
            displayArea.innerHTML = news.map(item => `
                <div class="route-card" onclick="window.location.href='details.html?type=news&id=${item.id}'" style="height: 200px;">
                    <img src="${item.image}" alt="${item.title}" style="height: 100%; object-fit: cover;">
                    <div class="card-overlay">
                        <p class="card-tag">UDOSTĘPNIONE</p>
                        <h3 class="card-name">${item.title}</h3>
                    </div>
                </div>
            `).join('');
        });
    }

    // Logout in settings page
    const logoutSetting = document.getElementById('logoutSetting');
    if (logoutSetting) {
        logoutSetting.addEventListener('click', () => {
            if (confirm('Czy na pewno chcesz się wylogować?')) {
                localStorage.removeItem('mt_current_user');
                window.location.href = 'index.html';
            }
        });
    }

    // Logout on profile page
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Czy na pewno chcesz się wylogować?')) {
                localStorage.removeItem('mt_current_user');
                window.location.href = 'index.html';
            }
        });
    }
});

