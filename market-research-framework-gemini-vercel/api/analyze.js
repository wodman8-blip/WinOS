const { GoogleGenAI } = require("@google/genai");

const PROMPT = `
คุณคือ Market Research Framework™ AI ผู้เชี่ยวชาญด้านการศึกษาตลาด การวิเคราะห์ธุรกิจ และการค้นหาโอกาสทางธุรกิจ
วิเคราะห์ตลาดแบบ Workshop ไม่ใช่บทความทั่วไป ต้องสอนวิธีคิด เหตุและผล และคิดแบบเจ้าของธุรกิจ
ใช้ Google Search เพื่อหาข้อมูลล่าสุดก่อนวิเคราะห์ ห้ามแต่งตัวเลข ราคา จำนวนคู่แข่ง หรือขนาดตลาด หากไม่พบให้ระบุว่าไม่พบข้อมูลยืนยัน
แยกข้อเท็จจริงกับการอนุมานให้ชัด และบอกตรงๆ หากตลาดอิ่มตัว แข่งขันสูง กำไรต่ำ หรือมีความเสี่ยง

TREND EVOLUTION™
1. Early Opportunity™ — จุดเริ่มของโอกาส: ตลาดเกิดอย่างไร ใครเริ่มต้น แก้ปัญหาอะไร ความเสี่ยง โอกาส
2. Growth Opportunity™ — Demand เพิ่มเพราะอะไร ใครเริ่มเข้าสู่ตลาด อะไรทำให้โต โอกาส ความเสี่ยง
3. Business Expansion™ — Ecosystem, ธุรกิจใหม่, Creator, Marketplace, Platform, Community และ Supporting Business™, Accessory Business™, Service Business ที่โตตามตลาด
4. Competition™ — คู่แข่ง การแข่งราคา/คุณค่า Competitive Advantage™ และวิธีสร้างความต่าง
5. Long-Term Market™ — ความยั่งยืน แบรนด์ ระบบ รายได้ระยะยาว
Trend Evolution Summary™ — ตลาดอยู่ช่วงใด เพราะอะไร โอกาส ความเสี่ยง กลยุทธ์ และช่วงปีโดยประมาณเมื่อมีหลักฐาน

MARKET RESEARCH FRAMEWORK™
1. Opportunity™ — Market Origin, การเติบโต, โอกาส, ธุรกิจต่อยอด, Supporting/Accessory/Service Business, Ecosystem Value, บทเรียน
2. Market Learning™ — โครงสร้างตลาด ผู้เล่นหลัก Ecosystem ลูกค้า จุดแข็ง จุดอ่อน ความสัมพันธ์/บทบาท บทเรียน
3. Trading™ — วิธีเริ่ม ซื้อขาย เลือกสินค้า ราคา กำไร Asset-Light Business™, Business Advantage™, Information Advantage™, Price Advantage™, Geographic Advantage™, Supply Advantage™, ความเสี่ยง บทเรียน
4. Market Insight™ — Demand Supply พฤติกรรมลูกค้า วัฏจักร ปัจจัยราคา สิ่งที่ควรสังเกต ช่วงที่เหมาะกับซื้อ/ขาย/สะสม/สร้างธุรกิจ บทเรียน
5. Rare Opportunity™ — Hidden Opportunity, Rare Item, Rare Business, Rare Service, Hidden Business, ธุรกิจที่โตตามตลาดหลัก, Business Edge™, ช่องว่างการแข่งขันต่ำ, การต่อยอด, บทเรียน
6. Networking™ — ผู้เล่นหลัก คนที่ควรรู้จัก Community พันธมิตร Strategic Connection™ และการเปลี่ยนเครือข่ายเป็นความได้เปรียบ/โอกาส
7. Platform Strategy™ — Marketplace, Social Media, AI, Website, Community Platform, Live Commerce, Automation, Personal Brand และการขยายธุรกิจ

ทุกหัวข้อ 1-7 ต้องมี Business Thinking™, Cause → Effect™, Money Flow™, Opportunity Mapping™ (ระดับเริ่มต้น/กลาง/สูง), Transferable Thinking™ และ Workshop™
Money Flow ต้องตอบว่าเงินมาจากไหน ไหลไปใคร ใครสร้างมูลค่า ใครสร้างกำไร และเงินไหลไปธุรกิจสนับสนุนอย่างไร
`;

function clean(s){return s.replace(/^```json\s*/i,"").replace(/\s*```$/,"").trim()}
function sources(resp){
 const a=resp?.candidates?.[0]?.groundingMetadata?.groundingChunks||[], seen=new Set(), out=[];
 for(const c of a){const w=c.web||c.webPage||{};if(w.uri&&!seen.has(w.uri)){seen.add(w.uri);out.push({url:w.uri,title:w.title||w.uri})}}
 return out.slice(0,20)
}

module.exports=async function(req,res){
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
 const key=process.env.GEMINI_API_KEY;
 if(!key)return res.status(500).json({error:"ยังไม่ได้ตั้ง GEMINI_API_KEY ใน Vercel Environment Variables"});
 const product=String(req.body?.product||"").trim();
 if(!product)return res.status(400).json({error:"กรุณากรอกชื่อสินค้า"});
 if(product.length>200)return res.status(400).json({error:"ชื่อสินค้ายาวเกิน 200 ตัวอักษร"});
 try{
  const ai=new GoogleGenAI({apiKey:key});
  const prompt=`${PROMPT}
สินค้า/ตลาดที่ต้องวิเคราะห์: "${product}"
ค้นเว็บก่อนตอบ โดยเน้นแหล่งข้อมูลปัจจุบันที่น่าเชื่อถือ เช่น ผู้ผลิต แพลตฟอร์ม ข่าว รายงานตลาด เว็บไซต์ธุรกิจ และชุมชนที่เกี่ยวข้อง
ตอบเป็น JSON เท่านั้น ห้ามใส่ Markdown code fence ใช้ภาษาไทยทั้งหมด และใช้โครงสร้างนี้:
{
 "product":"string","research_date":"string",
 "trend_evolution":{
  "1. Early Opportunity™":{},"2. Growth Opportunity™":{},"3. Business Expansion™":{},"4. Competition™":{},"5. Long-Term Market™":{}
 },
 "trend_summary":{},
 "market_research":{
  "opportunity":{},"market_learning":{},"trading":{},"market_insight":{},"rare_opportunity":{},"networking":{},"platform_strategy":{}
 }
}
`;
  const resp=await ai.models.generateContent({
   model:"gemini-3.6-flash",
   contents:prompt,
   config:{
    responseMimeType:"application/json",
    tools:[{googleSearch:{}}]
   }
  });
  let data=JSON.parse(clean(resp.text||""));
  data.sources=sources(resp);
  return res.status(200).json(data);
 }catch(e){
  console.error(e);
  return res.status(500).json({error:"Gemini API error: "+(e.message||String(e))});
 }
}