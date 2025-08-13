// frontend/script.js
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // ส่งข้อมูลไปยัง backend
  const response = await fetch('http://localhost:3000/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  // ตัวแปรที่ใช้ในการแสดงข้อความ
  const messageElement = document.getElementById('message');
  
  // ถ้า response status เป็น 200 หรือ OK, หมายถึง login สำเร็จ
  if (response.ok) {
    messageElement.style.color = 'green'; // สีเขียวสำหรับข้อความสำเร็จ
    messageElement.innerText = `Login สำเร็จ! สวัสดี, ${username}`;
    // redirect ไปยังหน้า dashboard หรือหน้าหลัก
    setTimeout(() => {
      window.location.href = '/dashboard';  // เปลี่ยนให้เป็นหน้าที่คุณต้องการ
    }, 2000);  // รอ 2 วินาทีแล้วเปลี่ยนหน้า
  } else {
    // แสดงข้อความผิดพลาด
    messageElement.style.color = 'red'; // สีแดงสำหรับข้อความผิดพลาด
    messageElement.innerText = data.message || 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง';
  }
});
