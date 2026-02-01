const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// Load biến môi trường
dotenv.config();

// Tạo ứng dụng express
const app = express();

// Chọn port chạy
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Cho FE gọi API
app.use(express.json()); // Cho Sever đọc được dữ liệu JSON từ Client gửi lên

app.get('/', (req, res) => {
    res.status(200).json({
        status: 'Welcome to Seafood Website',
        message: '🚀 Server is working nicely!',
        docs: ''
    });
    // res.send('Server hải sản đã hoạt động tốt! 🚀');
});

app.get('/health', (req, res) => {
    res.send('Server hải sản đang hoạt động tốt! 🚀');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})
