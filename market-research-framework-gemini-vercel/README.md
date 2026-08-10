# Market Research Framework™ — Gemini + Vercel

## Deploy โดยไม่ต้องติดตั้งโปรแกรม
1. สร้าง GitHub repository
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้
3. Vercel → Add New Project → Import Git Repository
4. Deploy
5. Project → Settings → Environment Variables
6. เพิ่ม `GEMINI_API_KEY` = Gemini API Key จาก Google AI Studio
7. เลือก Production และ Preview
8. Redeploy
9. เปิด URL Vercel แล้วกรอกชื่อสินค้า

API Key อยู่ฝั่ง Vercel Function ไม่ได้ฝังใน HTML

ระบบใช้ Gemini API ผ่าน `@google/genai` และเปิด Google Search grounding เพื่อค้นข้อมูลเว็บล่าสุดก่อนวิเคราะห์
