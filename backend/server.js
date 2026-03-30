const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: '../.env' });

const app = express();
app.use(cors());
app.use(express.json());

// Kết nối MongoDB
const dbUrl = process.env.DB_URL || 'mongodb://localhost:27017/devops_db';
mongoose.connect(dbUrl)
    .then(() => console.log('✅ DB Connected'))
    .catch(err => console.error('❌ DB Error:', err));

// 3.2 Health Check
app.get('/health', (req, res) => res.json({ status: "ok" }));

// 3.1 About Page
app.get('/about', (req, res) => {
    res.json({
        fullname: "Nguyễn Văn A", // <-- SỬA Ở ĐÂY
        studentId: "20123456",    // <-- SỬA Ở ĐÂY
        class: "20DT1"            // <-- SỬA Ở ĐÂY
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));