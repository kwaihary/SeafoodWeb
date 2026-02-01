// 1. Khai báo thư viện
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// 2. Load biến môi trường
dotenv.config();

// 3. Khởi tạo ứng dụng express
const app = express();

// 4. PORT
const PORT = process.env.PORT || 5000;

// 5. Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        status: 'OK',
        messsage: 'Welcome to Seafood Website',
        docs: '',
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: '🚀 Server is working nicely!',
    })
    // res.send('Server hải sản đã hoạt động tốt! 🚀');
});

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});