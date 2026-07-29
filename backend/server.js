const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');
const multer = require('multer');
const path = require('path');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173', // Adres naszego Frontendu React (Vite)
        methods: ['GET', 'POST']
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Konfiguracja bazy MongoDB
// Dla testów użyjemy lokalnej bazy lub wpisz tu URI do MongoDB Atlas
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mototrip';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Połączono z MongoDB'))
    .catch(err => console.error('❌ Błąd połączenia z MongoDB:', err));

// Konfiguracja uploadu plików (Multer) - krok do AWS S3 / Firebase w przyszłości
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// Upublicznienie folderu z obrazkami
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Prosty endpoint testowy
app.get('/', (req, res) => {
    res.send('API Mototrip Działa!');
});

// Endpoint na wspinanie zdjęć (Mock pod AWS S3)
app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).send('Nie wybrano pliku.');
    res.json({ imageUrl: `/uploads/${req.file.filename}` });
});

// WebSocket - Czat na żywo i powiadomienia
io.on('connection', (socket) => {
    console.log(`🔌 Użytkownik podłączony: ${socket.id}`);

    // Przykładowe odbieranie wiadomości
    socket.on('send_message', (data) => {
        // Wysyłanie do wszystkich innych
        socket.broadcast.emit('receive_message', data);
    });

    socket.on('disconnect', () => {
        console.log(`🔌 Użytkownik odłączony: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`🚀 Serwer uruchomiony na porcie ${PORT}`);
});
