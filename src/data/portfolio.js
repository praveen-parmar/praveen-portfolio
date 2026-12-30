/**
 * Praveen Parmar — Personal Portfolio Data
 * All personal information is real. Placeholder fields are clearly marked.
 * Edit this file to update your biodata anywhere in the portfolio.
 */

// ===== PERSONAL / BASIC INFO =====
export const PERSONAL = {
  name: 'Praveen Parmar',
  location: 'Vadodara, Gujarat, India',
  phone: '+91 9468848891',
  email: 'praveenlohar2005@email.com',
  github: 'github.com/praveen-parmar',
  linkedin: 'www.linkedin.com/in/praveen-parmar-255555400/',
  tagline: 'BCA Student & Aspiring Web Developer',
};

// ===== CAREER OBJECTIVE / PROFESSIONAL SUMMARY =====
export const PROFESSIONAL_SUMMARY = `Motivated third-year Bachelor of Computer Applications (BCA) student interested in web development, software development, and emerging technologies. Developing practical projects while learning modern tools and strengthening technical and problem-solving skills. Seeking an internship or entry-level opportunity to gain hands-on, real-world experience.`;

// ===== ABOUT =====
export const ABOUT = {
  title: 'About Me',
  intro: `Hi, I am Praveen Parmar, a BCA student currently in my third year at Sigma University, Vadodara. I am passionate about building digital experiences and specialize in frontend development. I love exploring new web technologies and creating efficient, user-friendly, and visually appealing web applications.`,
  description: `I am a motivated third-year Bachelor of Computer Applications (BCA) student interested in web development, software development, and emerging technologies. I am developing practical projects while learning modern tools and strengthening my technical and problem-solving skills. I am seeking an internship or entry-level opportunity to gain hands-on, real-world experience.`,
};

// ===== EDUCATION =====
export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Sigma University, Vadodara',
    duration: '2024–2027',
    status: 'Currently pursuing third year.',
    description: 'Focus on software development, web technologies, database management, and emerging technologies.',
  },
];

// ===== TECHNICAL SKILLS =====
export const TECHNICAL_SKILLS = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'PHP',
  'Python (Learning)',
  'MySQL',
  'NoSQL (Basic)',
  'Git',
  'GitHub',
  'Visual Studio Code',
  'MS Office',
  'React (Basic)',
];

// ===== SOFT SKILLS =====
export const SOFT_SKILLS = [
  'Communication',
  'Teamwork',
  'Quick Learning',
  'Problem-Solving',
  'Time Management',
];

// ===== LANGUAGES =====
export const LANGUAGES = [
  { name: 'Hindi', proficiency: 'Native' },
  { name: 'English', proficiency: 'Professional' },
  { name: 'Gujarati', proficiency: 'Native' },
];

// ===== PROJECTS =====
export const PROJECTS = [
  {
    number: '01',
    name: 'Student Management System',
    category: 'Web App',
    description: 'A web-based application to add, update, view, and delete student records, making student information easier to manage.',
    technologies: 'HTML, CSS, PHP, MySQL',
    github: '',
    live_demo: '',
    image: '/images/projects/student-management-home.webp',
    screenshots: [
      {
        url: '/images/projects/student-management-home.webp',
        title: 'Home Dashboard',
        caption: 'Main navigation & quick overview of system records',
      },
      {
        url: '/images/projects/student-management-add.webp',
        title: 'Add Student Record',
        caption: 'Student registration form with validation and MySQL database insertion',
      },
      {
        url: '/images/projects/student-management-list.webp',
        title: 'Student Directory',
        caption: 'View, edit, and delete student entries in real-time',
      },
    ],
  },
  {
    number: '02',
    name: 'QR Code Attendance System',
    category: 'Web App',
    description: 'A QR-based attendance tracking system that helps record and manage student attendance in an organized way.',
    technologies: 'HTML, CSS, JavaScript, PHP, MySQL',
    github: '',
    live_demo: '',
    image: '/images/projects/qr-attendance-login.png.png',
    screenshots: [
      {
        url: '/images/projects/qr-attendance-login.png.png',
        title: 'Login',
        caption: 'Student and administrator login screens for the QR attendance system',
      },
      {
        url: '/images/projects/qr-attendance-home.png.png',
        title: 'Home',
        caption: 'Main landing page with quick navigation to scanning and management',
      },
      {
        url: '/images/projects/qr-attendance-student-dashboard.png.png',
        title: 'Student Dashboard',
        caption: 'Dashboard view showing a student attendance overview',
      },
      {
        url: '/images/projects/qr-attendance-admin-dashboard.png.png',
        title: 'Admin Dashboard',
        caption: 'Administrator dashboard with attendance and class summaries',
      },
      {
        url: '/images/projects/qr-attendance-generate-qr.png.png',
        title: 'Generate QR',
        caption: 'Generate QR codes for attendance marking',
      },
      {
        url: '/images/projects/qr-attendance-scan-qr.png.png',
        title: 'Scan QR',
        caption: 'Scanner screen for marking attendance by scanning a QR code',
      },
      {
        url: '/images/projects/qr-attendance-manage-student.png.png',
        title: 'Manage Students',
        caption: 'Manage student records and details',
      },
      {
        url: '/images/projects/qr-attendance-manage-subjects.png.png',
        title: 'Manage Subjects',
        caption: 'Manage subjects and class information',
      },
      {
        url: '/images/projects/qr-attendance-records.png.png',
        title: 'Records',
        caption: 'Attendance records view',
      },
      {
        url: '/images/projects/qr-attendance-report.png.png',
        title: 'Reports',
        caption: 'Report view for attendance summaries',
      },
    ],
  },
];

// ===== ACHIEVEMENTS =====
// Leave empty until you have real achievements to add.
export const ACHIEVEMENTS = [];

// ===== RESUME =====
// Place your resume PDF at public/Resume.pdf
// (served at /Resume.pdf when the site is running)
export const RESUME = {
  filename: 'Resume.pdf',
  available: true,
  fileUrl: '/Resume.pdf',
};

// ===== CONTACT =====
export const CONTACT = {
  email: 'praveenlohar2005@email.com',
  phone: '+91 9468848891',
  location: 'Vadodara, Gujarat, India',
  github: 'github.com/praveen-parmar',
  linkedin: 'www.linkedin.com/in/praveen-parmar-255555400/',
};