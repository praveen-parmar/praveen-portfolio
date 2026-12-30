# Praveen Parmar — Personal Portfolio

A modern, dark-themed personal portfolio website built with React and Vite. It showcases my skills, education, projects, and contact information with smooth animations and an engaging user experience.

## Overview

This portfolio is a single-page React application featuring a sleek dark design (Kanit font, accent color `#B600A8`), interactive project showcases, and scroll-based animations. It is fully responsive and optimized for fast loading.

## Main Features

- **Hero section** with animated gradient heading and call-to-action
- **About & Career Objective** sections with character-by-character text reveal animation
- **Education, Skills, Soft Skills & Languages** displayed in clean service-style lists
- **Project showcase** with sticky scroll-synced cards
- **Screenshot galleries** with thumbnail navigation, swipe support, and full-screen lightbox viewer
- **Resume download** button for easy access to my CV
- **Contact section** with email, GitHub, LinkedIn, and phone links
- **Smooth fade-in animations** triggered on scroll using IntersectionObserver
- **Fully responsive** layout for mobile, tablet, and desktop

## Animations

- Scroll-triggered fade-in transitions
- Character-by-character text reveal in the About section
- Sticky project cards with scale-on-scroll effect
- Hover effects on gallery images, thumbnails, and buttons
- Lightbox modal with smooth scale-in transition

## Technologies Used

- **React 18** — UI components and state management
- **Vite 5** — Fast development server and production bundler
- **JavaScript (ES6+)** — Application logic
- **CSS3** — Custom styling, responsive design, animations
- **HTML5** — Semantic markup

## Projects

### 1. Student Management System
A web-based application to add, update, view, and delete student records, making student information easier to manage.

- **Technologies:** HTML, CSS, PHP, MySQL
- **Features:** Student registration with validation, real-time record management, MySQL database integration
- **Screenshots:** Home Dashboard, Add Student Record, Student Directory

### 2. QR Code Attendance System
A QR-based attendance tracking system that helps record and manage student attendance in an organized way.

- **Technologies:** HTML, CSS, JavaScript, PHP, MySQL
- **Features:** QR code generation and scanning, student/admin dashboards, attendance records and reports
- **Screenshots:** Login, Home, Student & Admin Dashboards, Generate/Scan QR, Manage Students/Subjects, Records, Reports

## Resume Download

The portfolio includes a **Download Resume** button in the Resume section that lets visitors download my CV (PDF) directly. The button is fully visible and clickable on all screen sizes.

## Installation & Running

### Prerequisites
- Node.js (v16 or higher recommended)
- npm

### Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/praveen-parmar/praveen-portfolio.git
   cd praveen-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the URL shown in your terminal (usually `http://localhost:5173`).

## Build for Production

To create an optimized production build:

```bash
npm run build
```

The output will be generated in the `dist/` folder, ready to deploy to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

You can preview the production build locally with:

```bash
npm run preview
```

## Author

**Praveen Parmar**
- Location: Vadodara, Gujarat, India
- GitHub: [github.com/praveen-parmar](https://github.com/praveen-parmar)
- LinkedIn: [praveen-parmar-255555400](https://www.linkedin.com/in/praveen-parmar-255555400/)
- Email: praveenlohar2005@email.com

## License

This project is open source and available for personal use and learning. Feel free to fork and customize it for your own portfolio.