const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path'); // เพิ่ม module path สำหรับการจัดการไฟล์

const app = express();

// ใช้ body-parser เพื่อดึงข้อมูลจาก request body
app.use(bodyParser.json());

// เปิดการใช้งาน CORS
app.use(cors());

// เสิร์ฟไฟล์ frontend (login.html) ผ่าน server
app.use(express.static(path.join(__dirname, '../frontend'))); // ให้ server เข้าถึงไฟล์ในโฟลเดอร์ frontend

// Route สำหรับการ login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const users = [
    { username: 'user1', password: 'password123' },
    { username: 'user2', password: 'password456' }
  ];

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    res.json({ message: 'Login สำเร็จ!' });
  } else {
    res.status(401).json({ message: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' });
  }
});

// เมื่อเข้าที่ / จะส่งไฟล์ login.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

// เริ่ม server
app.listen(3000, () => console.log('Server is running on http://localhost:3000'));
