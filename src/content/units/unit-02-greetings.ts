import type { Unit } from '../schema';

export const unit02Greetings: Unit = {
  slug: 'unit-02-greetings',
  phase: 1,
  titleTh: 'ทักทาย & แนะนำตัว',
  titleEn: 'Greetings & Introductions',
  descriptionTh: 'เรียนรู้การทักทาย แนะนำตัว และคำสุภาพพื้นฐานในชีวิตประจำวัน',
  lessons: [
    // TEMPLATE: copy this lesson shape when authoring new lessons
    {
      slug: 'l-greet-01-hello',
      titleTh: 'คำทักทายพื้นฐาน',
      goalTh: 'จบบทนี้คุณจะทักทายและกล่าวลาเป็นภาษาอังกฤษได้',
      vocab: [
        { wordEn: 'hello', meaningTh: 'สวัสดี', exampleEn: 'Hello!', exampleTh: 'สวัสดี!' },
        { wordEn: 'hi', meaningTh: 'หวัดดี (ไม่เป็นทางการ)', exampleEn: 'Hi, Tom.', exampleTh: 'หวัดดีทอม' },
        { wordEn: 'goodbye', meaningTh: 'ลาก่อน', exampleEn: 'Goodbye!', exampleTh: 'ลาก่อน!' },
        { wordEn: 'thank you', meaningTh: 'ขอบคุณ', exampleEn: 'Thank you.', exampleTh: 'ขอบคุณ' },
      ],
      dialogue: [
        { speaker: 'A', en: 'Hello! How are you?', th: 'สวัสดี เป็นยังไงบ้าง?' },
        { speaker: 'B', en: "I'm fine, thank you.", th: 'สบายดี ขอบคุณ' },
      ],
      grammar: {
        titleTh: 'ทักทายตามเวลา',
        bodyTh: '"Hello" ใช้ได้ทุกเวลา ส่วน "Good morning/afternoon/evening" ใช้ตามช่วงเวลา',
      },
      quiz: [
        { type: 'choice', promptTh: '"goodbye" แปลว่าอะไร', question: 'goodbye', options: ['สวัสดี', 'ลาก่อน', 'ขอบคุณ'], answerIndex: 1 },
        { type: 'fill', promptTh: 'เติมคำทักทาย', sentence: '____, how are you?', answer: 'hello' },
        { type: 'listen', audioText: 'thank you', options: ['ขอบคุณ', 'ลาก่อน'], answerIndex: 0 },
      ],
    },
    {
      slug: 'l-greet-02-how-are-you',
      titleTh: 'ถามสารทุกข์',
      goalTh: 'จบบทนี้คุณจะถามและตอบ "เป็นยังไงบ้าง" เป็นภาษาอังกฤษได้',
      vocab: [
        { wordEn: 'How are you?', meaningTh: 'เป็นยังไงบ้าง?', exampleEn: 'How are you today?', exampleTh: 'วันนี้เป็นยังไงบ้าง?' },
        { wordEn: "I'm fine", meaningTh: 'ฉันสบายดี', exampleEn: "I'm fine, thanks.", exampleTh: 'ฉันสบายดี ขอบคุณ' },
        { wordEn: 'good', meaningTh: 'ดี', exampleEn: "I'm good.", exampleTh: 'ฉันดี' },
        { wordEn: 'not bad', meaningTh: 'ก็ดีนะ / พอใช้ได้', exampleEn: 'Not bad, thank you.', exampleTh: 'พอใช้ได้ ขอบคุณ' },
        { wordEn: 'and you?', meaningTh: 'แล้วคุณล่ะ?', exampleEn: "I'm fine. And you?", exampleTh: 'ฉันสบายดี แล้วคุณล่ะ?' },
      ],
      dialogue: [
        { speaker: 'A', en: 'Hi! How are you?', th: 'หวัดดี เป็นยังไงบ้าง?' },
        { speaker: 'B', en: "I'm fine, thanks. And you?", th: 'สบายดี ขอบคุณ แล้วคุณล่ะ?' },
        { speaker: 'A', en: "I'm good, thank you!", th: 'ฉันดีเลย ขอบคุณ!' },
      ],
      grammar: {
        titleTh: 'วิธีตอบ "How are you?"',
        bodyTh: 'ตอบได้หลายแบบ: "I\'m fine." / "I\'m good." / "Not bad." แล้วต่อด้วย "And you?" เพื่อถามกลับ',
      },
      quiz: [
        { type: 'choice', promptTh: '"I\'m fine" แปลว่าอะไร', question: "I'm fine", options: ['ฉันหิวข้าว', 'ฉันสบายดี', 'ฉันเหนื่อย'], answerIndex: 1 },
        { type: 'fill', promptTh: 'เติมคำถามกลับ', sentence: "I'm fine. ____ you?", answer: 'and' },
        { type: 'listen', audioText: 'How are you?', options: ['สบายดีไหม?', 'ชื่ออะไร?', 'อยู่ที่ไหน?'], answerIndex: 0 },
      ],
    },
    {
      slug: 'l-greet-03-introduction',
      titleTh: 'แนะนำตัว',
      goalTh: 'จบบทนี้คุณจะบอกชื่อและถามชื่อคนอื่นเป็นภาษาอังกฤษได้',
      vocab: [
        { wordEn: 'My name is', meaningTh: 'ฉันชื่อ...', exampleEn: 'My name is Sara.', exampleTh: 'ฉันชื่อซาร่า' },
        { wordEn: "What's your name?", meaningTh: 'คุณชื่ออะไร?', exampleEn: "What's your name?", exampleTh: 'คุณชื่ออะไร?' },
        { wordEn: 'Nice to meet you', meaningTh: 'ยินดีที่ได้รู้จัก', exampleEn: 'Nice to meet you, Sara.', exampleTh: 'ยินดีที่ได้รู้จัก ซาร่า' },
        { wordEn: 'Nice to meet you too', meaningTh: 'ยินดีที่ได้รู้จักเช่นกัน', exampleEn: 'Nice to meet you too!', exampleTh: 'ยินดีที่ได้รู้จักเช่นกัน!' },
        { wordEn: 'I am', meaningTh: 'ฉันคือ / ฉันเป็น', exampleEn: 'I am from Thailand.', exampleTh: 'ฉันมาจากประเทศไทย' },
      ],
      dialogue: [
        { speaker: 'A', en: "Hi! I'm Alex. What's your name?", th: 'หวัดดี ฉันชื่อแอล็กซ์ คุณชื่ออะไร?' },
        { speaker: 'B', en: "My name is Nong. Nice to meet you!", th: 'ฉันชื่อน้อง ยินดีที่ได้รู้จัก!' },
        { speaker: 'A', en: 'Nice to meet you too, Nong!', th: 'ยินดีที่ได้รู้จักเช่นกัน น้อง!' },
      ],
      grammar: {
        titleTh: 'แนะนำตัวสองแบบ',
        bodyTh: '"My name is..." และ "I\'m..." ใช้แทนกันได้ เช่น "My name is Nong." = "I\'m Nong." ทั้งสองแบบถูกต้อง',
      },
      quiz: [
        { type: 'choice', promptTh: '"Nice to meet you" แปลว่าอะไร', question: 'Nice to meet you', options: ['ลาก่อน', 'ยินดีที่ได้รู้จัก', 'ขอบคุณ'], answerIndex: 1 },
        { type: 'fill', promptTh: 'แนะนำชื่อตัวเอง', sentence: 'My ____ is Nong.', answer: 'name' },
        { type: 'listen', audioText: "What's your name?", options: ['คุณชื่ออะไร?', 'คุณอายุเท่าไหร่?', 'คุณมาจากไหน?'], answerIndex: 0 },
      ],
    },
    {
      slug: 'l-greet-04-polite-words',
      titleTh: 'คำสุภาพ',
      goalTh: 'จบบทนี้คุณจะใช้คำสุภาพพื้นฐานในชีวิตประจำวันเป็นภาษาอังกฤษได้',
      vocab: [
        { wordEn: 'please', meaningTh: 'กรุณา / โปรด (ใช้เพิ่มความสุภาพ)', exampleEn: 'Can I have water, please?', exampleTh: 'ขอน้ำหน่อยได้ไหม กรุณา?' },
        { wordEn: 'sorry', meaningTh: 'ขอโทษ (รู้สึกผิด)', exampleEn: 'I am sorry.', exampleTh: 'ฉันขอโทษ' },
        { wordEn: 'excuse me', meaningTh: 'ขอโทษนะ (ขอทาง / เรียกความสนใจ)', exampleEn: 'Excuse me, where is the bathroom?', exampleTh: 'ขอโทษนะ ห้องน้ำอยู่ที่ไหน?' },
        { wordEn: "you're welcome", meaningTh: 'ยินดี / ไม่เป็นไร (ตอบ thank you)', exampleEn: "You're welcome!", exampleTh: 'ยินดีเลย!' },
      ],
      dialogue: [
        { speaker: 'A', en: 'Excuse me, can I sit here?', th: 'ขอโทษนะ ฉันนั่งที่นี่ได้ไหม?' },
        { speaker: 'B', en: 'Yes, please!', th: 'ได้เลย กรุณา!' },
        { speaker: 'A', en: 'Thank you!', th: 'ขอบคุณ!' },
        { speaker: 'B', en: "You're welcome.", th: 'ยินดีเลย' },
      ],
      grammar: {
        titleTh: '"Sorry" กับ "Excuse me" ต่างกันอย่างไร?',
        bodyTh: '"Sorry" ใช้เมื่อรู้สึกผิดหรือทำให้ใครไม่สบาย เช่น เดินชนคน\n"Excuse me" ใช้เพื่อขอทาง เรียกความสนใจ หรือขอโทษเบาๆ เช่น ขอผ่านไป',
      },
      quiz: [
        { type: 'choice', promptTh: 'จะขอทางบนรถไฟฟ้า ควรพูดว่าอะไร?', question: 'ขอทาง', options: ['Sorry', 'Excuse me', 'Thank you'], answerIndex: 1 },
        { type: 'fill', promptTh: 'เติมคำตอบรับขอบคุณ', sentence: "You're ____.", answer: 'welcome' },
        { type: 'listen', audioText: 'please', options: ['กรุณา', 'ขอโทษ', 'ยินดี'], answerIndex: 0 },
      ],
    },
  ],
};
