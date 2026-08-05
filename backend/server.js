/**
 * Backend Node.js / Express Server Entry Point
 * Nền tảng Trò chơi Giáo dục Tương tác Tiểu học - Bộ sách Kết nối tri thức
 */

const express = require('express');
const path = require('path');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Express Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS for development & demo
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// API Routes
app.use('/api', apiRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ONLINE',
        service: 'Primary School Interactive Game Platform Backend API',
        curriculum: 'Kết nối tri thức với cuộc sống (Lớp 1 - 5)',
        timestamp: new Date().toISOString()
    });
});

// Serve frontend static files if present
app.use(express.static(path.join(__dirname, '../public')));

// Fallback to index.html
app.get('*', (req, res) => {
    const indexPath = path.join(__dirname, '../public/index.html');
    if (require('fs').existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        res.send('Server Backend API đang chạy. Vui lòng truy cập /api/curriculum/subjects để xem danh sách môn học.');
    }
});

// Only listen if executed directly
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`=======================================================`);
        console.log(`🚀 BACKEND API SERVER RUNNING AT: http://localhost:${PORT}`);
        console.log(`📖 CHƯƠNG TRÌNH SGK: KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (LỚP 1-5)`);
        console.log(`=======================================================`);
    });
}

module.exports = app;
