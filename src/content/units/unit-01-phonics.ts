import type { Unit } from '../schema';

export const unit01Phonics: Unit = {
  slug: 'unit-01-phonics',
  phase: 1,
  titleTh: 'เสียง & ตัวอักษร',
  titleEn: 'Phonics: Sounds & Letters',
  descriptionTh: 'เรียนรู้เสียงสระ พยัญชนะ และการอ่านคำสั้นๆ เป็นจุดเริ่มต้นของการอ่านภาษาอังกฤษ',
  lessons: [
    {
      slug: 'l-phon-01-short-vowels',
      titleTh: 'สระเสียงสั้น (Short Vowels)',
      goalTh: 'จบบทนี้คุณจะรู้จักเสียงสระสั้น a, e, i, o, u และอ่านคำง่ายๆ ได้',
      vocab: [
        { wordEn: 'cat', meaningTh: 'แมว — เสียง /æ/ (แอ)', exampleEn: 'a cat', exampleTh: 'แมวหนึ่งตัว' },
        { wordEn: 'bed', meaningTh: 'เตียง — เสียง /ɛ/ (เอ็ห)', exampleEn: 'a bed', exampleTh: 'เตียงหนึ่งหลัง' },
        { wordEn: 'sit', meaningTh: 'นั่ง — เสียง /ɪ/ (อิ)', exampleEn: 'Please sit.', exampleTh: 'กรุณานั่ง' },
        { wordEn: 'hot', meaningTh: 'ร้อน — เสียง /ɒ/ (ออ)', exampleEn: 'It is hot.', exampleTh: 'มันร้อน' },
        { wordEn: 'cup', meaningTh: 'แก้ว/ถ้วย — เสียง /ʌ/ (อะ)', exampleEn: 'a cup', exampleTh: 'แก้วหนึ่งใบ' },
      ],
      dialogue: [
        { speaker: 'ครู', en: 'Look at this: c-a-t. What word is this?', th: 'ดูนี่: c-a-t คำนี้คืออะไร?' },
        { speaker: 'นักเรียน', en: 'Cat!', th: 'แคท!' },
        { speaker: 'ครู', en: 'Great! Cat means "แมว".', th: 'เยี่ยม! Cat แปลว่า แมว' },
      ],
      grammar: {
        titleTh: 'สระเสียงสั้นทั้ง 5',
        bodyTh: 'a = /æ/ เหมือน "แอ" (cat)\ne = /ɛ/ เหมือน "เอ็ห" (bed)\ni = /ɪ/ เหมือน "อิ" (sit)\no = /ɒ/ เหมือน "ออ" (hot)\nu = /ʌ/ เหมือน "อะ" สั้นๆ (cup)',
      },
      quiz: [
        { type: 'choice', promptTh: 'คำว่า "cat" ใช้เสียงสระอะไร?', question: 'cat', options: ['/æ/ เหมือน "แอ"', '/ɪ/ เหมือน "อิ"', '/ʌ/ เหมือน "อา"'], answerIndex: 0 },
        { type: 'listen', audioText: 'bed', options: ['เตียง', 'แมว', 'แก้ว'], answerIndex: 0 },
        { type: 'choice', promptTh: 'คำว่า "cup" แปลว่าอะไร?', question: 'cup', options: ['ร้อน', 'นั่ง', 'แก้ว/ถ้วย'], answerIndex: 2 },
        { type: 'listen', audioText: 'hot', options: ['ร้อน', 'เย็น', 'นั่ง'], answerIndex: 0 },
      ],
    },
    {
      slug: 'l-phon-02-consonants',
      titleTh: 'พยัญชนะที่พบบ่อย',
      goalTh: 'จบบทนี้คุณจะรู้จักเสียงพยัญชนะ b, d, m, s, t และอ่านคำที่ขึ้นต้นด้วยพยัญชนะเหล่านี้ได้',
      vocab: [
        { wordEn: 'bag', meaningTh: 'กระเป๋า — ขึ้นต้นด้วย /b/', exampleEn: 'a bag', exampleTh: 'กระเป๋าหนึ่งใบ' },
        { wordEn: 'dog', meaningTh: 'สุนัข — ขึ้นต้นด้วย /d/', exampleEn: 'a dog', exampleTh: 'สุนัขหนึ่งตัว' },
        { wordEn: 'map', meaningTh: 'แผนที่ — ขึ้นต้นด้วย /m/', exampleEn: 'a map', exampleTh: 'แผนที่หนึ่งแผ่น' },
        { wordEn: 'sun', meaningTh: 'ดวงอาทิตย์ — ขึ้นต้นด้วย /s/', exampleEn: 'the sun', exampleTh: 'ดวงอาทิตย์' },
        { wordEn: 'top', meaningTh: 'ด้านบน/ยอด — ขึ้นต้นด้วย /t/', exampleEn: 'at the top', exampleTh: 'ที่ด้านบน' },
      ],
      dialogue: [
        { speaker: 'ครู', en: 'This starts with "b": bag.', th: 'คำนี้ขึ้นต้นด้วย "b": bag' },
        { speaker: 'นักเรียน', en: 'B... bag!', th: 'บ... แบ็ก!' },
        { speaker: 'ครู', en: 'Yes! "b" sounds like the Thai "บ".', th: 'ใช่! "b" ออกเสียงเหมือน "บ" ในภาษาไทย' },
      ],
      grammar: {
        titleTh: 'เทียบเสียงพยัญชนะอังกฤษ-ไทย',
        bodyTh: 'b = /b/ เหมือน "บ" (bag)\nd = /d/ เหมือน "ด" (dog)\nm = /m/ เหมือน "ม" (map)\ns = /s/ เหมือน "ส" (sun)\nt = /t/ เหมือน "ต" (top)',
      },
      quiz: [
        { type: 'listen', audioText: 'dog', options: ['สุนัข', 'แมว', 'นก'], answerIndex: 0 },
        { type: 'choice', promptTh: 'คำว่า "sun" ขึ้นต้นด้วยเสียงอะไร?', question: 'sun', options: ['/t/', '/s/', '/b/'], answerIndex: 1 },
        { type: 'listen', audioText: 'map', options: ['แผนที่', 'กระเป๋า', 'ดวงอาทิตย์'], answerIndex: 0 },
        { type: 'fill', promptTh: 'เติมพยัญชนะตัวแรก: ___og = สุนัข', sentence: '___og', answer: 'd' },
      ],
    },
    {
      slug: 'l-phon-03-blends',
      titleTh: 'การผสมเสียง (Consonant Blends)',
      goalTh: 'จบบทนี้คุณจะอ่านคำที่มีพยัญชนะผสม bl, st, tr ได้',
      vocab: [
        { wordEn: 'blue', meaningTh: 'สีน้ำเงิน — เสียง bl-', exampleEn: 'a blue sky', exampleTh: 'ท้องฟ้าสีน้ำเงิน' },
        { wordEn: 'black', meaningTh: 'สีดำ — เสียง bl-', exampleEn: 'a black cat', exampleTh: 'แมวสีดำ' },
        { wordEn: 'stop', meaningTh: 'หยุด — เสียง st-', exampleEn: 'Please stop.', exampleTh: 'กรุณาหยุด' },
        { wordEn: 'star', meaningTh: 'ดาว — เสียง st-', exampleEn: 'a bright star', exampleTh: 'ดาวที่สว่าง' },
        { wordEn: 'tree', meaningTh: 'ต้นไม้ — เสียง tr-', exampleEn: 'a big tree', exampleTh: 'ต้นไม้ใหญ่' },
        { wordEn: 'trip', meaningTh: 'การเดินทาง — เสียง tr-', exampleEn: 'a short trip', exampleTh: 'การเดินทางสั้นๆ' },
      ],
      dialogue: [
        { speaker: 'ครู', en: '"bl" = b + l together fast. Try: blue.', th: '"bl" คือ b + l รวมกันเร็วๆ ลอง: blue' },
        { speaker: 'นักเรียน', en: 'Bl... blue!', th: 'บล... บลู!' },
        { speaker: 'ครู', en: 'Perfect! Now try "stop".', th: 'เยี่ยมมาก! ทีนี้ลอง "stop"' },
      ],
      grammar: {
        titleTh: 'Consonant Blend คืออะไร?',
        bodyTh: 'Consonant Blend คือพยัญชนะ 2 ตัวที่อยู่ติดกันและออกเสียงทั้งคู่\nbl = บล (blue, black)\nst = สต (stop, star)\ntr = ทร (tree, trip)\nวิธีฝึก: ออกเสียงพยัญชนะแรก แล้วต่อด้วยพยัญชนะที่สองทันที',
      },
      quiz: [
        { type: 'choice', promptTh: '"blue" ขึ้นต้นด้วย blend อะไร?', question: 'blue', options: ['st-', 'tr-', 'bl-'], answerIndex: 2 },
        { type: 'listen', audioText: 'stop', options: ['หยุด', 'ดาว', 'ต้นไม้'], answerIndex: 0 },
        { type: 'listen', audioText: 'tree', options: ['ต้นไม้', 'สีน้ำเงิน', 'การเดินทาง'], answerIndex: 0 },
        { type: 'choice', promptTh: '"star" แปลว่าอะไร?', question: 'star', options: ['หยุด', 'ดาว', 'ต้นไม้'], answerIndex: 1 },
      ],
    },
    {
      slug: 'l-phon-04-cvc-words',
      titleTh: 'อ่านคำสั้นๆ (CVC Words)',
      goalTh: 'จบบทนี้คุณจะอ่านคำรูปแบบ CVC (พยัญชนะ-สระ-พยัญชนะ) ได้อย่างคล่อง',
      vocab: [
        { wordEn: 'cat', meaningTh: 'แมว — c-a-t', exampleEn: 'The cat is small.', exampleTh: 'แมวตัวนั้นตัวเล็ก' },
        { wordEn: 'dog', meaningTh: 'สุนัข — d-o-g', exampleEn: 'The dog runs.', exampleTh: 'สุนัขวิ่ง' },
        { wordEn: 'sun', meaningTh: 'ดวงอาทิตย์ — s-u-n', exampleEn: 'The sun is hot.', exampleTh: 'ดวงอาทิตย์ร้อน' },
        { wordEn: 'map', meaningTh: 'แผนที่ — m-a-p', exampleEn: 'Read the map.', exampleTh: 'อ่านแผนที่' },
        { wordEn: 'pen', meaningTh: 'ปากกา — p-e-n', exampleEn: 'a red pen', exampleTh: 'ปากกาสีแดง' },
      ],
      dialogue: [
        { speaker: 'ครู', en: 'CVC = Consonant + Vowel + Consonant. Like: c-a-t = cat.', th: 'CVC = พยัญชนะ + สระ + พยัญชนะ เช่น c-a-t = cat' },
        { speaker: 'นักเรียน', en: 'So d-o-g = dog?', th: 'แล้ว d-o-g = dog ใช่ไหม?' },
        { speaker: 'ครู', en: 'Exactly! You got it!', th: 'ถูกต้องเลย! เก่งมาก!' },
      ],
      grammar: {
        titleTh: 'รูปแบบ CVC — กุญแจสู่การอ่าน',
        bodyTh: 'CVC = Consonant (พยัญชนะ) + Vowel (สระ) + Consonant (พยัญชนะ)\nวิธีอ่าน: ออกเสียงทีละตัว แล้วรวมกัน\nc + a + t = /k/ + /æ/ + /t/ = "cat"\nd + o + g = /d/ + /ɒ/ + /g/ = "dog"\nฝึกอ่านช้าๆ แล้วค่อยเร็วขึ้น',
      },
      quiz: [
        { type: 'listen', audioText: 'pen', options: ['ปากกา', 'แมว', 'แผนที่'], answerIndex: 0 },
        { type: 'choice', promptTh: 'คำว่า "sun" มีรูปแบบอะไร?', question: 'sun', options: ['CVC', 'CVCC', 'VCC'], answerIndex: 0 },
        { type: 'fill', promptTh: 'สะกดคำว่า "map": m-a-___', sentence: 'm-a-___', answer: 'p' },
        { type: 'listen', audioText: 'cat', options: ['แมว', 'สุนัข', 'ปากกา'], answerIndex: 0 },
      ],
    },
  ],
};
