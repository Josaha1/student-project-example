# 🎓 My Portfolio Website

โปรเจคเว็บไซต์ Portfolio สำหรับนักศึกษา ICT มหาวิทยาลัยศรีปทุม

## 📌 คุณสมบัติ

- ✅ Responsive Design (รองรับทุกหน้าจอ)
- ✅ Bootstrap 5 Framework
- ✅ แสดงข้อมูลส่วนตัว ทักษะ และช่องทางติดต่อ
- ✅ มีโหมดสว่าง/มืด (Dark Mode)
- ✅ Animation และ Smooth Scroll
- ✅ พร้อมอัพโหลดขึ้น GitHub Pages

## 🚀 วิธีใช้งาน

### 1. แก้ไขข้อมูลส่วนตัว

เปิดไฟล์ `index.html` และแก้ไขส่วนต่อไปนี้:

```html
<!-- แก้ไขชื่อของคุณ -->
<span class="text-primary" id="studentName">ชื่อของคุณ</span>

<!-- แก้ไขรหัสนักศึกษา -->
<span id="studentId">XXXXXXXXXX</span>
```

### 2. แก้ไขลิงก์โซเชียลมีเดีย

```html
<!-- Email -->
<a href="mailto:your.email@example.com">

<!-- GitHub -->
<a href="https://github.com/yourusername">

<!-- Facebook -->
<a href="https://facebook.com/yourprofile">

<!-- LINE -->
<a href="https://line.me/ti/p/yourlineid">
```

### 3. ปรับแต่งสี

เปิดไฟล์ `style.css` และแก้ไข CSS Variables:

```css
:root {
    --primary-color: #0d6efd;  /* สีหลัก */
    --secondary-color: #6c757d;
    /* ... */
}
```

### 4. เพิ่มรูปภาพ

- วางรูปภาพไว้ในโฟลเดอร์ `images/`
- แก้ไข path ใน HTML:
  ```html
  <img src="images/your-photo.jpg" alt="My Photo">
  ```

## 📁 โครงสร้างโปรเจค

```
my-portfolio/
├── index.html          # หน้าหลัก
├── style.css           # ไฟล์ CSS
├── script.js           # ไฟล์ JavaScript
├── images/             # โฟลเดอร์รูปภาพ
│   └── (รูปภาพของคุณ)
└── README.md           # ไฟล์นี้
```

## 🌐 วิธีอัพโหลดขึ้น GitHub Pages

### ขั้นตอนที่ 1: สร้าง Repository
1. ไปที่ [github.com](https://github.com)
2. คลิก "New repository"
3. ตั้งชื่อ repository (เช่น `my-portfolio`)
4. เลือก **Public**
5. คลิก "Create repository"

### ขั้นตอนที่ 2: อัพโหลดไฟล์
1. คลิก "uploading an existing file"
2. ลากไฟล์ทั้งหมดมาวาง
3. เขียน commit message: "Initial commit"
4. คลิก "Commit changes"

### ขั้นตอนที่ 3: เปิดใช้งาน GitHub Pages
1. ไปที่ **Settings** > **Pages**
2. เลือก Branch: **main**
3. คลิก **Save**
4. รอ 1-2 นาที
5. เว็บไซต์จะอยู่ที่: `https://username.github.io/repository-name`

## 🎨 ฟีเจอร์พิเศษ

### Dark Mode
- คลิกปุ่ม "เปลี่ยนธีม" เพื่อสลับโหมด
- ระบบจะจำการตั้งค่าของคุณอัตโนมัติ

### Smooth Scrolling
- คลิกเมนูเพื่อเลื่อนหน้าอย่างนุ่มนวล

### Easter Egg
- ลองกดลูกศร: ↑ ↑ ↓ ↓ ← → ← → B A

## 📚 เทคโนโลยีที่ใช้

- HTML5
- CSS3
- JavaScript (ES6+)
- Bootstrap 5.3.2
- Bootstrap Icons

## 🐛 แก้ไขปัญหา

### ปัญหา: เว็บไม่แสดงผลบน GitHub Pages
- ตรวจสอบว่ามีไฟล์ `index.html` (ตัวพิมพ์เล็ก)
- ตรวจสอบ Settings > Pages ว่าเลือก Branch ถูกต้อง

### ปัญหา: รูปภาพไม่แสดง
- ใช้ relative path: `images/photo.jpg`
- ห้ามใช้ absolute path: `C:/Users/...`

### ปัญหา: CSS/JS ไม่ทำงาน
- ตรวจสอบ path ของไฟล์
- ดู Console ในเบราว์เซอร์ (F12)

## 📝 To-Do List (สำหรับปรับปรุง)

- [ ] เพิ่มรูปภาพโปรไฟล์
- [ ] เพิ่มหน้า Projects
- [ ] เพิ่มแบบฟอร์มติดต่อ
- [ ] เพิ่ม Google Analytics
- [ ] เพิ่ม SEO Meta Tags

## 👨‍💻 ผู้พัฒนา

**ชื่อของคุณ**
- รหัสนักศึกษา: XXXXXXXXXX
- สาขา: ICT
- มหาวิทยาลัย: ศรีปทุม

## 📄 License

สามารถนำไปใช้และปรับแต่งได้อย่างอิสระ (MIT License)

---

**💡 Tips:** อย่าลืมอัพเดทเว็บไซต์เป็นประจำและเพิ่มโปรเจคใหม่ๆ เข้าไป!

🌟 **ถ้าชอบ กด Star ได้เลย!**
