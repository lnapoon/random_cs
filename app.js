/**
 * Random Quiz App - Core Application Logic
 */

// --- Initial Preset Questions ---
const DEFAULT_QUESTIONS = [
  {
    id: "q1",
    question: "อะไรเอ่ย มีขา 4 ขา แต่เดินไม่ได้?",
    answer: "โต๊ะ หรือ เก้าอี้",
    category: "ปริศนากวนๆ",
    active: true
  },
  {
    id: "q2",
    question: "ดาวเคราะห์ดวงใดในระบบสุริยะที่ได้ชื่อว่าเป็น 'ดาวเคราะห์สีแดง'?",
    answer: "ดาวอังคาร (Mars)",
    category: "วิทยาศาสตร์",
    active: true
  },
  {
    id: "q3",
    question: "เมืองหลวงของประเทศออสเตรเลีย คือเมืองอะไร?",
    answer: "แคนเบอร์รา (Canberra) ไม่ใช่ซิดนีย์",
    category: "ความรู้รอบตัว",
    active: true
  },
  {
    id: "q4",
    question: "ปลาอะไรเอ่ย มีสองหัวและว่ายน้ำเร็วที่สุด?",
    answer: "ปลาเร็วจัง! (ปลา...วาฬสองหัวไม่มีหรอก มุกกวนๆ)",
    category: "ปริศนากวนๆ",
    active: true
  },
  {
    id: "q5",
    question: "ธาตุที่มีสัญลักษณ์ทางเคมีเป็น 'Au' คือธาตุอะไร?",
    answer: "ทองคำ (Gold / Aurum)",
    category: "วิทยาศาสตร์",
    active: true
  },
  {
    id: "q6",
    question: "กำแพงเมืองจีนสร้างขึ้นในรัชสมัยของจักรพรรดิพระองค์ใดเป็นหลักในการเริ่มรวมกำแพง?",
    answer: "จิ๋นซีฮ่องเต้ (Qin Shi Huang)",
    category: "ประวัติศาสตร์",
    active: true
  },
  {
    id: "q7",
    question: "นกอะไรเอ่ย บินไม่ได้ แต่ดำน้ำและว่ายน้ำได้เก่งมาก?",
    answer: "นกเพนกวิน (Penguin)",
    category: "ความรู้รอบตัว",
    active: true
  },
  // --- 30 ข้อ: ความรู้คอมพิวเตอร์ทั่วไป ---
  {
    id: "comp_1",
    question: "อุปกรณ์ใดในคอมพิวเตอร์ที่ทำหน้าที่เปรียบเสมือน 'สมอง' คอยคำนวณและประมวลผลคำสั่งทั้งหมด?",
    answer: "CPU (Central Processing Unit) หรือ หน่วยประมวลผลกลาง",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_2",
    question: "หน่วยความจำประเภทใดที่ต้องใช้กระแสไฟฟ้าเลี้ยงตลอดเวลา และข้อมูลจะสูญหายทันทีเมื่อปิดเครื่อง (Volatile Memory)?",
    answer: "RAM (Random Access Memory)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_3",
    question: "อุปกรณ์จัดเก็บข้อมูลแบบ SSD ย่อมาจากคำว่าอะไร และมีข้อดีกว่า Hard Disk Drive (HDD) อย่างไร?",
    answer: "Solid State Drive มีข้อดีคืออ่าน-เขียนข้อมูลเร็วกว่ามาก ทนแรงกระแทกได้ดีกว่า และไม่มีเสียงรบกวนเนื่องจากไม่มีจานหมุน",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_4",
    question: "ในระบบคอมพิวเตอร์ 1 ไบต์ (Byte) มีค่าเท่ากับกี่บิต (Bit)?",
    answer: "8 บิต (Bit)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_5",
    question: "1 กิกะไบต์ (Gigabyte หรือ GB) มีขนาดเท่ากับกี่เมกะไบต์ (Megabyte หรือ MB) ในระบบฐานสอง?",
    answer: "1,024 MB (หรือ 1,000 MB ตามระบบฐานสิบ)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_6",
    question: "โปรแกรมขนาดเล็กที่ฝังอยู่ในเมนบอร์ด ทำหน้าที่ตรวจสอบอุปกรณ์ฮาร์ดแวร์ก่อนเริ่มโหลดระบบปฏิบัติการ เรียกว่าอะไร?",
    answer: "BIOS (Basic Input/Output System) หรือ UEFI ในรุ่นปัจจุบัน",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_7",
    question: "ระบบปฏิบัติการสมาร์ทโฟน 'Android' ถูกพัฒนาขึ้นโดยใช้พื้นฐานจากเคอร์เนล (Kernel) ของระบบปฏิบัติการใด?",
    answer: "Linux (ลินุกซ์)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_8",
    question: "ซอฟต์แวร์ประเภท 'โอเพนซอร์ส' (Open Source Software) มีลักษณะสำคัญอย่างไร?",
    answer: "เป็นซอฟต์แวร์ที่เปิดเผยซอร์สโค้ด (Source Code) สู่สาธารณะ อนุญาตให้ทุกคนนำไปศึกษา แก้ไข และพัฒนาต่อยอดได้ฟรี",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_9",
    question: "โปรโตคอล 'HTTPS' ที่ใช้เปิดเว็บไซต์ ตัวอักษร 'S' ย่อมาจากคำว่าอะไร และมีประโยชน์อย่างไร?",
    answer: "ย่อมาจาก Secure (ปลอดภัย) มีการเข้ารหัสข้อมูล (Encryption ด้วย SSL/TLS) ป้องกันการถูกดักจับข้อมูลระหว่างทาง",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_10",
    question: "หมายเลขประจำเครื่องสำหรับระบุตัวตนของอุปกรณ์ในระบบเครือข่ายอินเทอร์เน็ต เช่น 192.168.1.1 เรียกว่าอะไร?",
    answer: "IP Address (Internet Protocol Address)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_11",
    question: "ระบบที่ทำหน้าที่แปลงชื่อเว็บไซต์ (Domain Name เช่น google.com) ให้กลายเป็นหมายเลข IP Address เพื่อให้คอมพิวเตอร์ค้นหากันเจอ เรียกว่าอะไร?",
    answer: "DNS (Domain Name System)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_12",
    question: "ใครคือผู้คิดค้นระบบ World Wide Web (WWW) ที่ทำให้เราสามารถเปิดดูเว็บไซต์ผ่านอินเทอร์เน็ตได้ในปัจจุบัน?",
    answer: "เซอร์ ทิม เบอร์เนิร์ส-ลี (Sir Tim Berners-Lee)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_13",
    question: "สุภาพสตรีท่านใดในประวัติศาสตร์ที่ได้รับการยกย่องว่าเป็น 'โปรแกรมเมอร์คนแรกของโลก'?",
    answer: "เอดา เลิฟเลซ (Ada Lovelace)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_14",
    question: "นักคณิตศาสตร์และนักวิทยาการคอมพิวเตอร์ชาวอังกฤษ ผู้ถอดรหัสเครื่อง Enigma ในสงครามโลกครั้งที่ 2 และได้รับการยกย่องว่าเป็นบิดาแห่งวิทยาการคอมพิวเตอร์สมัยใหม่ คือใคร?",
    answer: "แอลัน ทัวริง (Alan Turing)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_15",
    question: "คีย์ลัดบนคีย์บอร์ดที่นิยมใช้สำหรับคำสั่ง 'คัดลอก (Copy)' และ 'วาง (Paste)' บนระบบ Windows คือปุ่มใด?",
    answer: "Ctrl + C (คัดลอก) และ Ctrl + V (วาง) (สำหรับ Mac คือ Command + C และ Command + V)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_16",
    question: "คีย์ลัดสำหรับยกเลิกการกระทำล่าสุด (Undo) และทำซ้ำการกระทำล่าสุด (Redo) บนระบบ Windows คือปุ่มใด?",
    answer: "Ctrl + Z (Undo) และ Ctrl + Y (Redo)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_17",
    question: "มัลแวร์ประเภทที่ทำการล็อกรหัสไฟล์ทั้งหมดในเครื่องของเหยื่อ แล้วเรียกเก็บเงินเพื่อแลกกับการถอดรหัส เรียกว่าอะไร?",
    answer: "Ransomware (แรนซัมแวร์ หรือ มัลแวร์เรียกค่าไถ่)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_18",
    question: "กลโกงทางอินเทอร์เน็ตที่สร้างอีเมลหรือเว็บไซต์ปลอมเลียนแบบธนาคารหรือองค์กรน่าเชื่อถือ เพื่อหลอกขโมยรหัสผ่านหรือข้อมูลส่วนตัว เรียกว่าอะไร?",
    answer: "Phishing (ฟิชชิง)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_19",
    question: "การยืนยันตัวตนแบบ 2 ปัจจัย (Two-Factor Authentication หรือ 2FA) ช่วยเพิ่มความปลอดภัยให้กับบัญชีอย่างไร?",
    answer: "เพิ่มขั้นตอนยืนยันตัวตนอีกชั้นหนึ่ง เช่น รหัสผ่าน + รหัส OTP ในมือถือ ทำให้แม้คนร้ายรู้รหัสผ่านก็ยังเข้าสู่ระบบไม่ได้",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_20",
    question: "ระบบรักษาความปลอดภัยเครือข่ายที่ทำหน้าที่คัดกรองและตรวจสอบข้อมูลที่เข้า-ออกจากคอมพิวเตอร์ เปรียบเสมือนกำแพงกั้น เรียกว่าอะไร?",
    answer: "Firewall (ไฟร์วอลล์)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_21",
    question: "บริการฝากไฟล์ เช่น Google Drive, OneDrive หรือ iCloud จัดอยู่ในเทคโนโลยีการประมวลผลประเภทใด?",
    answer: "Cloud Computing (การประมวลผลแบบคลาวด์) ในหมวด Cloud Storage",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_22",
    question: "ไฟล์รูปภาพนามสกุล .PNG มีจุดเด่นแตกต่างจาก .JPG อย่างไรในการแสดงผลภาพกราฟิก?",
    answer: "PNG รองรับพื้นหลังแบบโปร่งใส (Transparent Background) และบีบอัดภาพโดยไม่สูญเสียความคมชัด (Lossless)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_23",
    question: "การบีบอัดไฟล์ (Compression) หลายๆ ไฟล์รวมกันเป็นไฟล์เดียวเพื่อประหยัดพื้นที่ นิยมใช้นามสกุลไฟล์ใด?",
    answer: ".zip หรือ .rar",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_24",
    question: "ภาษาหลักที่ใช้สำหรับกำหนดโครงสร้างและเนื้อหาของหน้าเว็บเพจ 'HTML' ย่อมาจากอะไร?",
    answer: "HyperText Markup Language",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_25",
    question: "ในการสร้างเว็บไซต์ ภาษาใดใช้สำหรับตกแต่งสไตล์ความสวยงาม และภาษาใดใช้สร้างตรรกะและการโต้ตอบกับผู้ใช้?",
    answer: "CSS (ความสวยงามและเลย์เอาต์) และ JavaScript (ตรรกะและการโต้ตอบกับผู้ใช้)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_26",
    question: "ระบบเลขฐานสอง (Binary System) ที่คอมพิวเตอร์ใช้ในการประมวลผลข้อมูลระดับล่างสุด ประกอบด้วยตัวเลขกี่ตัว และมีตัวเลขใดบ้าง?",
    answer: "2 ตัว ได้แก่ เลข 0 และ เลข 1",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_27",
    question: "คำว่า 'AI' ในวงการเทคโนโลยีคอมพิวเตอร์ ย่อมาจากคำว่าอะไร และหมายถึงอะไร?",
    answer: "Artificial Intelligence หมายถึง ปัญญาประดิษฐ์ หรือระบบคอมพิวเตอร์ที่จำลองความฉลาดและการคิดวิเคราะห์ของมนุษย์",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_28",
    question: "การ์ดจอ หรือ 'GPU' ย่อมาจากคำว่าอะไร และออกแบบมาเพื่อประมวลผลงานประเภทใดเป็นหลัก?",
    answer: "Graphics Processing Unit ออกแบบมาเพื่อประมวลผลกราฟิก แสดงผลภาพ 3 มิติ และการคำนวณคู่ขนานความเร็วสูง (เช่น AI / Deep Learning)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_29",
    question: "พอร์ตเชื่อมต่อยอดนิยม 'USB' ย่อมาจากคำว่าอะไร และหัวเชื่อมต่อรุ่นใหม่ที่สามารถเสียบสลับด้านได้เรียกว่าอะไร?",
    answer: "Universal Serial Bus และหัวเชื่อมต่อรุ่นใหม่คือ USB Type-C (USB-C)",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  },
  {
    id: "comp_30",
    question: "คำว่า 'บั๊ก' (Bug) ที่ใช้เรียกจุดผิดพลาดของโปรแกรมคอมพิวเตอร์ มีที่มาจากเหตุการณ์ใดในอดีต?",
    answer: "ทีมงานของ เกรซ ฮอปเปอร์ (Grace Hopper) พบ 'แมลงเม่า' เข้าไปติดในรีเลย์สวิตช์ของคอมพิวเตอร์ Harvard Mark II ในปี 1947 จนทำให้ระบบขัดข้อง",
    category: "ความรู้คอมพิวเตอร์ทั่วไป",
    active: true
  }
];

// --- Audio Synthesizer (Zero External Dependencies) ---
class SoundEffects {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTick() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(450 + Math.random() * 200, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  playSelected() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Chord)

      notes.forEach((freq, index) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + index * 0.06);

        gain.gain.setValueAtTime(0, now + index * 0.06);
        gain.gain.linearRampToValueAtTime(0.2, now + index * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.06 + 0.4);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + index * 0.06);
        osc.stop(now + index * 0.06 + 0.45);
      });
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  playReveal() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [440, 554.37, 659.25, 880, 1108.73]; // A Major celebration
      
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.18, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.6);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.65);
      });
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  playClick() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch (e) {}
  }
}

const sounds = new SoundEffects();

// --- Application State ---
const AppState = {
  questions: [],
  currentQuestion: null,
  isRevealed: false,
  isSpinning: false,
  noRepeatMode: false,
  usedQuestionIds: new Set(),
  history: [],
  activeTab: 'play', // 'play' or 'manage'
  editingQuestionId: null,

  load() {
    try {
      const saved = localStorage.getItem('random_quiz_data');
      const dataVer = localStorage.getItem('random_quiz_data_ver');
      const CURRENT_DATA_VER = '2.0';

      if (saved && dataVer === CURRENT_DATA_VER) {
        this.questions = JSON.parse(saved);
      } else if (saved) {
        // Upgrade from previous version: merge any missing default questions
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            const existingIds = new Set(parsed.map(q => q.id));
            const missingDefaults = DEFAULT_QUESTIONS.filter(q => !existingIds.has(q.id));
            this.questions = [...parsed, ...JSON.parse(JSON.stringify(missingDefaults))];
          } else {
            this.questions = JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
          }
        } catch {
          this.questions = JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
        }
        localStorage.setItem('random_quiz_data_ver', CURRENT_DATA_VER);
        this.save();
      } else {
        this.questions = JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
        localStorage.setItem('random_quiz_data_ver', CURRENT_DATA_VER);
        this.save();
      }

      const savedNoRepeat = localStorage.getItem('random_quiz_no_repeat');
      if (savedNoRepeat !== null) {
        this.noRepeatMode = JSON.parse(savedNoRepeat);
      }

      const savedSound = localStorage.getItem('random_quiz_sound');
      if (savedSound !== null) {
        sounds.enabled = JSON.parse(savedSound);
      }
    } catch (e) {
      console.error("Failed to load state", e);
      this.questions = JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
    }
  },

  save() {
    try {
      localStorage.setItem('random_quiz_data', JSON.stringify(this.questions));
      localStorage.setItem('random_quiz_no_repeat', JSON.stringify(this.noRepeatMode));
      localStorage.setItem('random_quiz_sound', JSON.stringify(sounds.enabled));
    } catch (e) {
      console.error("Failed to save state", e);
    }
  },

  getAvailableQuestions() {
    const activeQuestions = this.questions.filter(q => q.active !== false);
    if (!this.noRepeatMode) {
      return activeQuestions;
    }
    return activeQuestions.filter(q => !this.usedQuestionIds.has(q.id));
  },

  resetPool() {
    this.usedQuestionIds.clear();
    this.history = [];
    renderAll();
  }
};

// --- DOM Elements & UI Controller ---
const DOM = {
  // Tabs
  tabPlayBtn: document.getElementById('tabPlayBtn'),
  tabManageBtn: document.getElementById('tabManageBtn'),
  playSection: document.getElementById('playSection'),
  manageSection: document.getElementById('manageSection'),

  // Play controls
  btnStartRoll: document.getElementById('btnStartRoll'),
  btnRevealAnswer: document.getElementById('btnRevealAnswer'),
  btnReroll: document.getElementById('btnReroll'),
  btnResetPool: document.getElementById('btnResetPool'),
  noRepeatCheckbox: document.getElementById('noRepeatCheckbox'),
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  soundIcon: document.getElementById('soundIcon'),

  // Display Cards
  emptyStateCard: document.getElementById('emptyStateCard'),
  rollingDisplay: document.getElementById('rollingDisplay'),
  rollingText: document.getElementById('rollingText'),
  questionCard: document.getElementById('questionCard'),
  questionCategoryBadge: document.getElementById('questionCategoryBadge'),
  questionText: document.getElementById('questionText'),
  answerBox: document.getElementById('answerBox'),
  answerText: document.getElementById('answerText'),
  cardFlipIndicator: document.getElementById('cardFlipIndicator'),

  // Stats & Badges
  poolStatsBadge: document.getElementById('poolStatsBadge'),
  remainingCounter: document.getElementById('remainingCounter'),
  totalCounter: document.getElementById('totalCounter'),
  historyList: document.getElementById('historyList'),
  historyEmpty: document.getElementById('historyEmpty'),
  historyContainer: document.getElementById('historyContainer'),

  // Question Management
  questionForm: document.getElementById('questionForm'),
  inputQuestion: document.getElementById('inputQuestion'),
  inputAnswer: document.getElementById('inputAnswer'),
  inputCategory: document.getElementById('inputCategory'),
  formSubmitBtn: document.getElementById('formSubmitBtn'),
  cancelEditBtn: document.getElementById('cancelEditBtn'),
  questionCountBadge: document.getElementById('questionCountBadge'),
  questionTableBody: document.getElementById('questionTableBody'),
  searchInput: document.getElementById('searchInput'),
  selectAllBtn: document.getElementById('selectAllBtn'),
  deselectAllBtn: document.getElementById('deselectAllBtn'),
  resetDefaultBtn: document.getElementById('resetDefaultBtn'),
  exportBtn: document.getElementById('exportBtn'),
  importBtn: document.getElementById('importBtn'),
  importFileInput: document.getElementById('importFileInput')
};

// --- Initialization ---
function initApp() {
  AppState.load();
  setupEventListeners();
  renderAll();
}

// --- Event Listeners ---
function setupEventListeners() {
  // Tabs Navigation
  DOM.tabPlayBtn.addEventListener('click', () => switchTab('play'));
  DOM.tabManageBtn.addEventListener('click', () => switchTab('manage'));

  // Sound Toggle
  DOM.soundToggleBtn.addEventListener('click', () => {
    sounds.enabled = !sounds.enabled;
    AppState.save();
    updateSoundUI();
    if (sounds.enabled) sounds.playClick();
  });

  // No Repeat Mode Toggle
  DOM.noRepeatCheckbox.addEventListener('change', (e) => {
    AppState.noRepeatMode = e.target.checked;
    AppState.save();
    AppState.resetPool();
  });

  // Play Actions
  DOM.btnStartRoll.addEventListener('click', startRandomRoll);
  DOM.btnReroll.addEventListener('click', startRandomRoll);
  DOM.btnRevealAnswer.addEventListener('click', toggleRevealAnswer);
  DOM.btnResetPool.addEventListener('click', () => {
    AppState.resetPool();
    sounds.playClick();
  });

  // Manage Actions: Add / Edit
  DOM.questionForm.addEventListener('submit', handleFormSubmit);
  DOM.cancelEditBtn.addEventListener('click', cancelEditing);

  // Search & Batch Actions
  DOM.searchInput.addEventListener('input', renderQuestionList);
  DOM.selectAllBtn.addEventListener('click', () => setAllActive(true));
  DOM.deselectAllBtn.addEventListener('click', () => setAllActive(false));
  DOM.resetDefaultBtn.addEventListener('click', resetToDefaultQuestions);

  // Import / Export
  DOM.exportBtn.addEventListener('click', exportQuestionsJSON);
  DOM.importBtn.addEventListener('click', () => DOM.importFileInput.click());
  DOM.importFileInput.addEventListener('change', handleImportJSON);

  // Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    // Only in play tab and when not typing in inputs
    if (AppState.activeTab === 'play' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      if (e.code === 'Space' && !AppState.isSpinning) {
        e.preventDefault();
        startRandomRoll();
      } else if ((e.key === 'a' || e.key === 'A' || e.key === 'Enter') && AppState.currentQuestion && !AppState.isRevealed) {
        e.preventDefault();
        toggleRevealAnswer();
      }
    }
  });
}

// --- Tab Switching ---
function switchTab(tab) {
  AppState.activeTab = tab;
  sounds.playClick();

  if (tab === 'play') {
    DOM.tabPlayBtn.className = "flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 bg-indigo-600 text-white shadow-lg shadow-indigo-500/30";
    DOM.tabManageBtn.className = "flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 text-slate-400 hover:text-white hover:bg-slate-800/60";
    DOM.playSection.classList.remove('hidden');
    DOM.manageSection.classList.add('hidden');
    renderPlayStats();
  } else {
    DOM.tabManageBtn.className = "flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 bg-indigo-600 text-white shadow-lg shadow-indigo-500/30";
    DOM.tabPlayBtn.className = "flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 text-slate-400 hover:text-white hover:bg-slate-800/60";
    DOM.manageSection.classList.remove('hidden');
    DOM.playSection.classList.add('hidden');
    renderQuestionList();
  }
}

function updateSoundUI() {
  if (sounds.enabled) {
    DOM.soundIcon.innerHTML = `
      <svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
      </svg>
      <span class="text-xs font-medium text-emerald-300">เปิดเสียง</span>
    `;
    DOM.soundToggleBtn.className = "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all";
  } else {
    DOM.soundIcon.innerHTML = `
      <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"></path>
      </svg>
      <span class="text-xs font-medium text-slate-400">ปิดเสียง</span>
    `;
    DOM.soundToggleBtn.className = "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 hover:bg-slate-700 transition-all";
  }
}

// --- Randomizer Engine ---
function startRandomRoll() {
  if (AppState.isSpinning) return;

  const pool = AppState.getAvailableQuestions();

  if (pool.length === 0) {
    if (AppState.noRepeatMode && AppState.usedQuestionIds.size > 0) {
      alert("🎉 คุณสุ่มคำถามครบทุกข้อแล้ว! กำลังรีเซ็ตคลังคำถามใหม่");
      AppState.resetPool();
      startRandomRoll();
      return;
    }
    alert("⚠️ ไม่มีคำถามที่เปิดใช้งานอยู่ กรุณาเพิ่มคำถามหรือเปิดใช้งานในแท็บ 'จัดการคำถาม'");
    switchTab('manage');
    return;
  }

  // Start spinning state
  AppState.isSpinning = true;
  AppState.isRevealed = false;
  
  // UI Transitions
  DOM.emptyStateCard.classList.add('hidden');
  DOM.questionCard.classList.add('hidden');
  DOM.rollingDisplay.classList.remove('hidden');
  DOM.btnStartRoll.disabled = true;
  DOM.btnReroll.disabled = true;

  // Sound Context trigger
  sounds.init();

  // Animation cycle parameters
  let shuffleCount = 0;
  const totalShuffles = 25 + Math.floor(Math.random() * 10);
  let speed = 40; // milliseconds

  // Pick the winning question upfront
  const selectedIndex = Math.floor(Math.random() * pool.length);
  const targetQuestion = pool[selectedIndex];

  function shuffleStep() {
    shuffleCount++;
    const randomPick = pool[Math.floor(Math.random() * pool.length)];
    DOM.rollingText.textContent = randomPick.question;
    sounds.playTick();

    if (shuffleCount < totalShuffles) {
      // Exponential deceleration
      if (shuffleCount > totalShuffles - 10) {
        speed += 25;
      } else if (shuffleCount > totalShuffles - 5) {
        speed += 60;
      }
      setTimeout(shuffleStep, speed);
    } else {
      // Done spinning!
      finishRoll(targetQuestion);
    }
  }

  shuffleStep();
}

function finishRoll(selected) {
  AppState.isSpinning = false;
  AppState.currentQuestion = selected;
  AppState.isRevealed = false;

  if (AppState.noRepeatMode) {
    AppState.usedQuestionIds.add(selected.id);
  }

  // Add to history
  AppState.history.unshift({
    ...selected,
    timestamp: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
  });

  // Sound & Confetti for picking
  sounds.playSelected();

  // Update UI
  DOM.rollingDisplay.classList.add('hidden');
  DOM.questionCard.classList.remove('hidden');
  DOM.btnStartRoll.disabled = false;
  DOM.btnReroll.disabled = false;

  DOM.questionCategoryBadge.textContent = selected.category || "คำถามทั่วไป";
  DOM.questionText.textContent = selected.question;

  // Reset Answer box
  DOM.answerBox.classList.add('hidden');
  DOM.answerText.textContent = selected.answer;
  DOM.btnRevealAnswer.innerHTML = `
    <svg class="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
    </svg>
    <span>กดเพื่อดูเฉลย (Reveal)</span>
  `;
  DOM.btnRevealAnswer.className = "group flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl font-semibold bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 transition-all transform active:scale-95";

  renderPlayStats();
  renderHistory();
}

function toggleRevealAnswer() {
  if (!AppState.currentQuestion) return;

  AppState.isRevealed = !AppState.isRevealed;

  if (AppState.isRevealed) {
    sounds.playReveal();
    triggerConfetti();

    DOM.answerBox.classList.remove('hidden');
    DOM.btnRevealAnswer.innerHTML = `
      <svg class="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"></path>
      </svg>
      <span>ซ่อนเฉลย (Hide)</span>
    `;
    DOM.btnRevealAnswer.className = "group flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-all";
  } else {
    sounds.playClick();
    DOM.answerBox.classList.add('hidden');
    DOM.btnRevealAnswer.innerHTML = `
      <svg class="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
      </svg>
      <span>กดเพื่อดูเฉลย (Reveal)</span>
    `;
    DOM.btnRevealAnswer.className = "group flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl font-semibold bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 transition-all transform active:scale-95";
  }
}

// --- Confetti Celebration ---
function triggerConfetti() {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.75 },
      colors: ['#6366f1', '#ec4899', '#f59e0b', '#10b981']
    });
  }
}

// --- UI Renderers ---
function renderAll() {
  DOM.noRepeatCheckbox.checked = AppState.noRepeatMode;
  updateSoundUI();
  renderPlayStats();
  renderQuestionList();
  renderHistory();
}

function renderPlayStats() {
  const activeQuestions = AppState.questions.filter(q => q.active !== false);
  const pool = AppState.getAvailableQuestions();

  DOM.totalCounter.textContent = activeQuestions.length;
  DOM.remainingCounter.textContent = pool.length;

  if (AppState.noRepeatMode) {
    DOM.poolStatsBadge.textContent = `คงเหลือ ${pool.length} จาก ${activeQuestions.length} ข้อ`;
    DOM.btnResetPool.classList.remove('hidden');
  } else {
    DOM.poolStatsBadge.textContent = `ทั้งหมด ${activeQuestions.length} ข้อ (สุ่มซ้ำได้)`;
    DOM.btnResetPool.classList.add('hidden');
  }
}

function renderHistory() {
  if (AppState.history.length === 0) {
    DOM.historyEmpty.classList.remove('hidden');
    DOM.historyList.innerHTML = '';
    return;
  }

  DOM.historyEmpty.classList.add('hidden');
  DOM.historyList.innerHTML = AppState.history.slice(0, 10).map((item, idx) => `
    <li class="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 hover:bg-slate-800/80 transition-colors">
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-xs px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 font-medium">${item.category || "ทั่วไป"}</span>
            <span class="text-xs text-slate-400 font-mono">${item.timestamp}</span>
          </div>
          <p class="text-sm font-medium text-slate-200 mt-1 truncate">${item.question}</p>
          <p class="text-xs text-emerald-400 mt-0.5">เฉลย: ${item.answer}</p>
        </div>
      </div>
    </li>
  `).join('');
}

// --- Question Management Logic ---
function renderQuestionList() {
  const searchTerm = DOM.searchInput.value.trim().toLowerCase();
  let filtered = AppState.questions;

  if (searchTerm) {
    filtered = filtered.filter(q => 
      q.question.toLowerCase().includes(searchTerm) || 
      q.answer.toLowerCase().includes(searchTerm) ||
      (q.category && q.category.toLowerCase().includes(searchTerm))
    );
  }

  DOM.questionCountBadge.textContent = `${AppState.questions.length} คำถาม`;

  if (filtered.length === 0) {
    DOM.questionTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="py-8 text-center text-slate-400">
          <p class="text-base font-medium">ไม่พบคำถามที่ค้นหา</p>
          <p class="text-xs text-slate-400 mt-1">ลองพิมพ์คำค้นหาอื่น หรือเพิ่มคำถามใหม่ด้านซ้าย</p>
        </td>
      </tr>
    `;
    return;
  }

  DOM.questionTableBody.innerHTML = filtered.map((q, index) => `
    <tr class="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
      <td class="py-3.5 px-3 text-center">
        <input type="checkbox" 
               class="w-4 h-4 rounded text-indigo-600 bg-slate-900 border-slate-700 focus:ring-indigo-500" 
               ${q.active !== false ? 'checked' : ''} 
               onchange="toggleQuestionActive('${q.id}')">
      </td>
      <td class="py-3.5 px-3">
        <span class="inline-block px-2.5 py-1 text-xs rounded-full bg-slate-800 text-indigo-300 border border-slate-700">
          ${q.category || "ทั่วไป"}
        </span>
      </td>
      <td class="py-3.5 px-3 text-slate-200 font-medium">
        ${escapeHtml(q.question)}
      </td>
      <td class="py-3.5 px-3 text-emerald-400">
        ${escapeHtml(q.answer)}
      </td>
      <td class="py-3.5 px-3 text-right">
        <div class="flex items-center justify-end gap-1.5">
          <button onclick="startEditQuestion('${q.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-colors" title="แก้ไข">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
            </svg>
          </button>
          <button onclick="deleteQuestion('${q.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors" title="ลบ">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function handleFormSubmit(e) {
  e.preventDefault();

  const question = DOM.inputQuestion.value.trim();
  const answer = DOM.inputAnswer.value.trim();
  const category = DOM.inputCategory.value.trim() || "ทั่วไป";

  if (!question || !answer) {
    alert("กรุณากรอกทั้งคำถามและเฉลยให้ครบถ้วน");
    return;
  }

  if (AppState.editingQuestionId) {
    // Edit existing
    const idx = AppState.questions.findIndex(q => q.id === AppState.editingQuestionId);
    if (idx !== -1) {
      AppState.questions[idx].question = question;
      AppState.questions[idx].answer = answer;
      AppState.questions[idx].category = category;
    }
    cancelEditing();
  } else {
    // Add new
    const newQ = {
      id: "q_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      question,
      answer,
      category,
      active: true
    };
    AppState.questions.unshift(newQ);
    DOM.questionForm.reset();
  }

  AppState.save();
  sounds.playClick();
  renderAll();
}

window.startEditQuestion = function(id) {
  const item = AppState.questions.find(q => q.id === id);
  if (!item) return;

  AppState.editingQuestionId = id;
  DOM.inputQuestion.value = item.question;
  DOM.inputAnswer.value = item.answer;
  DOM.inputCategory.value = item.category || "";

  DOM.formSubmitBtn.textContent = "บันทึกการแก้ไข";
  DOM.cancelEditBtn.classList.remove('hidden');
  DOM.inputQuestion.focus();
};

function cancelEditing() {
  AppState.editingQuestionId = null;
  DOM.questionForm.reset();
  DOM.formSubmitBtn.textContent = "➕ เพิ่มคำถาม";
  DOM.cancelEditBtn.classList.add('hidden');
}

window.deleteQuestion = function(id) {
  if (confirm("ยืนยันที่จะลบคำถามข้อนี้ใช่หรือไม่?")) {
    AppState.questions = AppState.questions.filter(q => q.id !== id);
    AppState.usedQuestionIds.delete(id);
    AppState.save();
    sounds.playClick();
    renderAll();
  }
};

window.toggleQuestionActive = function(id) {
  const item = AppState.questions.find(q => q.id === id);
  if (item) {
    item.active = !item.active;
    AppState.save();
    renderPlayStats();
  }
};

function setAllActive(status) {
  AppState.questions.forEach(q => q.active = status);
  AppState.save();
  sounds.playClick();
  renderAll();
}

function resetToDefaultQuestions() {
  if (confirm("ต้องการรีเซ็ตกลับเป็นชุดคำถามตัวอย่างเริ่มต้นหรือไม่? (คำถามเดิมจะถูกแทนที่)")) {
    AppState.questions = JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
    AppState.resetPool();
    AppState.save();
    sounds.playClick();
    renderAll();
  }
}

// --- Import & Export JSON ---
function exportQuestionsJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(AppState.questions, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "quiz_questions_" + new Date().toISOString().slice(0, 10) + ".json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

function handleImportJSON(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const imported = JSON.parse(evt.target.result);
      if (Array.isArray(imported)) {
        const validated = imported.map((item, idx) => ({
          id: item.id || "imp_" + Date.now() + "_" + idx,
          question: item.question || item.q || "ไม่มีหัวข้อ",
          answer: item.answer || item.a || "-",
          category: item.category || "นำเข้า",
          active: item.active !== false
        }));

        if (confirm(`พบ ${validated.length} คำถาม ต้องการนำเข้าแบบ 'เพิ่มต่อท้าย' (กด OK) หรือ 'แทนที่ทั้งหมด' (กด Cancel)?`)) {
          AppState.questions = [...AppState.questions, ...validated];
        } else {
          AppState.questions = validated;
        }

        AppState.save();
        sounds.playReveal();
        renderAll();
        alert("✅ นำเข้าชุดคำถามสำเร็จ!");
      } else {
        alert("❌ รูปแบบไฟล์ JSON ไม่ถูกต้อง (ต้องเป็น Array ของคำถาม)");
      }
    } catch (err) {
      alert("❌ ไม่สามารถอ่านไฟล์ JSON ได้: " + err.message);
    }
  };
  reader.readAsText(file);
  DOM.importFileInput.value = '';
}

// --- Utilities ---
function escapeHtml(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Bootstrap
document.addEventListener('DOMContentLoaded', initApp);
