// Mototrip Database Service (using localStorage)
const DB = {

    // Bump this version number whenever you change the default seed data.
    // Browser will automatically wipe old data and reload fresh defaults.
    DB_VERSION: '6',

    init: function () {
        // Check if stored version matches; if not, wipe seed data so fresh defaults are written
        if (localStorage.getItem('mt_db_version') !== this.DB_VERSION) {
            localStorage.removeItem('mt_rallies');
            localStorage.removeItem('mt_news');
            localStorage.removeItem('mt_trips');
            localStorage.removeItem('mt_people');
            localStorage.setItem('mt_db_version', this.DB_VERSION);
        }

        if (!localStorage.getItem('mt_users')) {
            localStorage.setItem('mt_users', JSON.stringify([]));
        }
        if (!localStorage.getItem('mt_rallies')) {
            localStorage.setItem('mt_rallies', JSON.stringify([
                {
                    id: 1,
                    title: "Zlot Gwiaździsty w Częstochowie",
                    date: "2024-04-20",
                    image: "assets/rally_1.jpg",
                    description: "Otwarcie sezonu motocyklowego na Jasnej Górze.",
                    location: "Częstochowa, Polska",
                    lat: 50.8122,
                    lng: 19.1158,
                    author: "Admin"
                },
                {
                    id: 2,
                    title: "Mazurski Zlot Motocyklowy",
                    date: "2024-06-15",
                    image: "assets/rally_2.jpg",
                    description: "Wielka przygoda na Mazurach.",
                    location: "Giżycko, Polska",
                    lat: 54.0381,
                    lng: 21.7644,
                    author: "Admin"
                },
                {
                    id: 3,
                    title: "Bieszczadzka Tułaczka",
                    date: "2024-08-20",
                    image: "assets/rally_3.jpg",
                    description: "Trzy dni w Bieszczadach.",
                    location: "Ustrzyki, Polska",
                    lat: 49.4300,
                    lng: 22.5972,
                    author: "Admin"
                }
            ]));
        }
        if (!localStorage.getItem('mt_news')) {
            localStorage.setItem('mt_news', JSON.stringify([
                {
                    id: 1,
                    title: "Nowości od BMW na 2024 rok",
                    category: "Premiery",
                    image: "assets/news_1.jpg",
                    content: "BMW zaprezentowało nową serię motocykli turystycznych.",
                    date: "2024-02-15"
                },
                {
                    id: 2,
                    title: "Wyścigowa niedziela w Brnie",
                    category: "Sport",
                    image: "assets/rally_1.jpg",
                    content: "Emocjonujące zawody na czeskim torze.",
                    date: "2024-02-10"
                },
                {
                    id: 3,
                    title: "Nowy rekord na Nürburgringu",
                    category: "Wydarzenia",
                    image: "assets/rally_2.jpg",
                    content: "Kolejny motocykl zszedł poniżej 7 minut.",
                    date: "2024-02-12"
                },
                {
                    id: 4,
                    title: "Yamaha prezentuje model 2024",
                    category: "Premiery",
                    image: "assets/news_4.jpg",
                    content: "Nowa Yamaha R1 RN19 doczekała się następcy.",
                    date: "2024-02-10"
                }
            ]));
        }
        if (!localStorage.getItem('mt_trips')) {
            localStorage.setItem('mt_trips', JSON.stringify([
                {
                    id: 1,
                    title: "Pętla Bieszczadzka",
                    image: "assets/rally_2.jpg",
                    tag: "ZACHÓD SŁOŃCA",
                    description: "Najpiękniejsza trasa w południowej Polsce.",
                    lat: 49.2000,
                    lng: 22.4000,
                    author: "Adam Cup"
                },
                {
                    id: 2,
                    title: "Przełęcz Stelvio (Wirtualnie)",
                    image: "assets/rally_1.jpg",
                    tag: "ALPY",
                    description: "Kultowa trasa w sercu Alp włoskich.",
                    lat: 52.2297,
                    lng: 21.0122,
                    author: "Admin"
                },
                {
                    id: 3,
                    title: "Tor Poznań",
                    image: "assets/news_1.jpg",
                    tag: "SZYBKOŚĆ",
                    description: "Najlepszy tor wyścigowy w Polsce.",
                    lat: 52.4184,
                    lng: 16.7972,
                    author: "Admin"
                }
            ]));
        }
        if (!localStorage.getItem('mt_people')) {
            localStorage.setItem('mt_people', JSON.stringify([
                {
                    id: 1,
                    name: "Marek 'Lufa' Kowalski",
                    bike: "Yamaha R1",
                    lat: 52.2370,
                    lng: 21.0175,
                    location: "Warszawa",
                    image: "https://i.pravatar.cc/150?u=marek"
                },
                {
                    id: 2,
                    name: "Anna 'MotoGirl' Wiśniewska",
                    bike: "Kawasaki Ninja 650",
                    lat: 50.0647,
                    lng: 19.9450,
                    location: "Kraków",
                    image: "https://i.pravatar.cc/150?u=anna"
                },
                {
                    id: 3,
                    name: "Piotr 'Biker' Nowak",
                    bike: "Honda Africa Twin",
                    lat: 51.1079,
                    lng: 17.0385,
                    location: "Wrocław",
                    image: "https://i.pravatar.cc/150?u=piotr"
                }
            ]));
        }
    },

    // User Methods
    register: function (userData) {
        const users = JSON.parse(localStorage.getItem('mt_users'));
        users.push(userData);
        localStorage.setItem('mt_users', JSON.stringify(users));
        localStorage.setItem('mt_current_user', JSON.stringify(userData));
        return true;
    },

    getCurrentUser: function () {
        return JSON.parse(localStorage.getItem('mt_current_user'));
    },

    updateUser: function (updatedData) {
        const currentUser = this.getCurrentUser() || { username: 'Adam Cup', email: 'test@test.pl' };
        const users = JSON.parse(localStorage.getItem('mt_users')) || [];
        const index = users.findIndex(u => u.username === currentUser.username);
        if (index !== -1) {
            users[index] = { ...users[index], ...updatedData };
            localStorage.setItem('mt_users', JSON.stringify(users));
            localStorage.setItem('mt_current_user', JSON.stringify(users[index]));
            return true;
        } else {
            const newUserData = { ...currentUser, ...updatedData };
            users.push(newUserData);
            localStorage.setItem('mt_users', JSON.stringify(users));
            localStorage.setItem('mt_current_user', JSON.stringify(newUserData));
            return true;
        }
    },

    // Generic Methods
    getItems: function (key) {
        return JSON.parse(localStorage.getItem('mt_' + key)) || [];
    },

    getItemById: function (key, id) {
        const items = this.getItems(key);
        return items.find(item => item.id == id);
    },

    addItem: function (key, item) {
        const items = this.getItems(key);
        item.id = Date.now();
        items.unshift(item);
        localStorage.setItem('mt_' + key, JSON.stringify(items));
        return item;
    }
};

DB.init();
