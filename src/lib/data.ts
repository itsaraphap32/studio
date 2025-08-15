export type QuizQuestion = {
  q: string;
  a: string[]; // First answer is always the correct one
};

export type Course = {
  id: string;
  title: string;
  description: string;
  duration: string;
  videoId: string;
  featured: boolean;
  quiz: QuizQuestion[];
};

export type User = {
  uid: string;
  name: string;
  email: string;
  completedCourses: string[];
};

export const courses: Course[] = [
  {
    id: '1',
    title: 'การสร้างห้องเรียนดิจิทัลด้วย Google Classroom',
    description: 'เรียนรู้การใช้ Google Classroom เพื่อสร้างห้องเรียนออนไลน์ที่มีประสิทธิภาพ จัดการการบ้าน และสื่อสารกับนักเรียนอย่างง่ายดาย',
    duration: '2 ชั่วโมง',
    videoId: 'L057Gz_42G8',
    featured: true,
    quiz: [
      { q: 'Google Classroom เป็นบริการของบริษัทใด?', a: ['Google', 'Microsoft', 'Apple'] },
      { q: 'ข้อใดคือประโยชน์หลักของ Google Classroom?', a: ['จัดการเรียนการสอนออนไลน์', 'สร้างวิดีโอ', 'ออกแบบกราฟิก'] },
    ],
  },
  {
    id: '2',
    title: 'เทคนิคการสอนแบบ Active Learning ในศตวรรษที่ 21',
    description: 'ค้นพบเทคนิคและกลยุทธ์การสอนที่เน้นให้ผู้เรียนมีส่วนร่วม เพื่อส่งเสริมการคิดวิเคราะห์และการเรียนรู้ตลอดชีวิต',
    duration: '3 ชั่วโมง',
    videoId: 'fbe7-sF_v84',
    featured: true,
    quiz: [
      { q: 'Active Learning เน้นสิ่งใดเป็นสำคัญ?', a: ['การมีส่วนร่วมของผู้เรียน', 'การบรรยายของครู', 'การท่องจำ'] },
      { q: 'ข้อใดไม่ใช่ตัวอย่างของ Active Learning?', a: ['การนั่งฟังบรรยาย', 'การอภิปรายกลุ่ม', 'การทำโครงงาน'] },
    ],
  },
  {
    id: '3',
    title: 'การประยุกต์ใช้ AI เพื่อการศึกษา',
    description: 'สำรวจเครื่องมือ AI ที่สามารถช่วยครูในการสร้างสื่อการสอน ตรวจงาน และวิเคราะห์ข้อมูลการเรียนรู้ของนักเรียน',
    duration: '2.5 ชั่วโมง',
    videoId: '5g-MHZf3w9s',
    featured: true,
    quiz: [
      { q: 'AI ย่อมาจากอะไร?', a: ['Artificial Intelligence', 'Advanced Internet', 'Automated Information'] },
      { q: 'AI ช่วยครูในด้านใดได้บ้าง?', a: ['สร้างสื่อการสอนและตรวจงาน', 'ซ่อมคอมพิวเตอร์', 'สอนแทนครู'] },
    ],
  },
  {
    id: '4',
    title: 'การออกแบบสื่อการสอน Infographic ด้วย Canva',
    description: 'เรียนรู้หลักการออกแบบและใช้เครื่องมือ Canva เพื่อสร้าง Infographic ที่สวยงามและเข้าใจง่ายสำหรับนักเรียน',
    duration: '1.5 ชั่วโมง',
    videoId: 'PO_hin9yq_c',
    featured: false,
    quiz: [
        { q: 'Canva เป็นเครื่องมือสำหรับทำอะไร?', a: ['ออกแบบกราฟิก', 'เขียนโปรแกรม', 'ตัดต่อวิดีโอ'] },
        { q: 'Infographic ที่ดีควรมีลักษณะอย่างไร?', a: ['สวยงามและเข้าใจง่าย', 'มีแต่ข้อความยาวๆ', 'ใช้สีเยอะๆ'] },
    ],
  },
    {
    id: '5',
    title: 'จิตวิทยาวัยรุ่นสำหรับครูที่ปรึกษา',
    description: 'ทำความเข้าใจพัฒนาการทางความคิด อารมณ์ และสังคมของนักเรียนวัยรุ่น เพื่อการให้คำปรึกษาและดูแลช่วยเหลืออย่างมีประสิทธิภาพ',
    duration: '3 ชั่วโมง',
    videoId: 'gallery-video-id-5',
    featured: false,
    quiz: [
        { q: 'ช่วงวัยรุ่นมีลักษณะเด่นด้านใด?', a: ['การค้นหาเอกลักษณ์ตนเอง', 'การเชื่อฟังผู้ใหญ่', 'การชอบอยู่คนเดียว'] },
        { q: 'บทบาทสำคัญของครูที่ปรึกษาคืออะไร?', a: ['การรับฟังและให้คำแนะนำ', 'การลงโทษเมื่อทำผิด', 'การสอนทุกวิชา'] },
    ],
  },
];

export const users: { [key: string]: User } = {
  'mock-user-id': {
    uid: 'mock-user-id',
    name: 'คุณครู สมศรี',
    email: 'somsri@example.com',
    completedCourses: ['1'],
  },
};
