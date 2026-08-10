# Market Research Framework™ — Vercel + OpenAI

โปรเจกต์นี้ทำให้ผู้ใช้กรอกชื่อสินค้าเพียงอย่างเดียว แล้วส่งไปยัง Vercel Function เพื่อให้ OpenAI วิเคราะห์ตลาด โดยเก็บ API Key ไว้ฝั่งเซิร์ฟเวอร์

## ไฟล์
- `index.html` — หน้าเว็บ
- `api/analyze.js` — Vercel Serverless Function สำหรับเรียก OpenAI Responses API + Web Search
- `package.json` — dependency ของ OpenAI SDK
- `.env.example` — ตัวอย่าง Environment Variable
- `vercel.json` — configuration ขั้นต่ำ
- `reference-prototype.html` — ไฟล์ Prototype เดิมสำหรับอ้างอิง ไม่จำเป็นต่อการทำงาน

## Deploy โดยไม่ต้องติดตั้งโปรแกรม
1. สร้าง Repository ใหม่ใน GitHub
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้เข้า Repository โดยให้ `index.html` และโฟลเดอร์ `api` อยู่ระดับเดียวกัน
3. เข้า Vercel แล้วเลือก Add New Project → Import Git Repository
4. เลือก Repository นี้ แล้ว Deploy
5. หลังสร้าง Project ไปที่ Settings → Environment Variables
6. เพิ่ม `OPENAI_API_KEY` และใส่ API Key ของคุณ
7. เลือก Production (และ Preview ถ้าต้องการทดสอบ) แล้ว Save
8. Redeploy โปรเจกต์เพื่อให้ Environment Variable มีผล

Vercel Functions รันโค้ดฝั่งเซิร์ฟเวอร์โดยไม่ต้องดูแลเซิร์ฟเวอร์เอง และ Environment Variables ตั้งค่าได้จาก Project Settings → Environment Variables

## สำคัญ
ห้ามใส่ OpenAI API Key ใน `index.html` หรือ JavaScript ฝั่ง browser และห้าม commit ไฟล์ `.env` ขึ้น GitHub

## สิ่งที่เวอร์ชันนี้ทำ
- รับชื่อสินค้าอย่างเดียว
- ใช้ OpenAI Responses API
- เปิดใช้ Web Search เพื่อให้การวิเคราะห์อ้างอิงข้อมูลล่าสุด
- แสดงเฉพาะ Trend Evolution™ + Market Research Framework™ ตามโครงสร้างที่กำหนด
- ไม่มี KPI/Product Score Dashboard เพิ่มเติม

## หมายเหตุเรื่องค่าใช้บริการ
Vercel และ OpenAI เป็นคนละบริการและมีเงื่อนไข/ค่าใช้จ่ายของตัวเอง โปรดตรวจสอบแผนและ billing ของบัญชีที่ใช้ก่อนเปิดให้คนจำนวนมากใช้งาน
