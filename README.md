# Student Profile App

A modern React application showcasing student information and skills with a professional UI design.

## Project Description

The Student Profile App is a React-based web application that displays student information including:
- Student name
- Course details
- College name
- A comprehensive list of skills

## Features

- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Component-Based Architecture**: Clean separation of concerns with dedicated components
- **Modern Styling**: Beautiful gradient backgrounds and interactive elements
- **Easy to Customize**: Simple data structure for quick modifications

## Project Structure

```
student-profile-app/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── StudentProfile.jsx
│   │   ├── Skills.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   ├── App.css
│   │   └── components.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Components

### Header Component
Displays the application title and subtitle

### StudentProfile Component
Shows student information:
- Student Name
- Course
- College Name

### Skills Component
Displays a grid of student skills with hover effects

### Footer Component
Footer with copyright information

## Installation

1. Navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

## Building for Production

Build the project:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Customization

To customize the student data, edit the `studentData` and `skillsList` objects in `src/App.jsx`:

```javascript
const studentData = {
  name: 'Your Name',
  course: 'Your Course',
  college: 'Your College'
};

const skillsList = [
  'Your Skill 1',
  'Your Skill 2',
  // ... add more skills
];
```

## Technologies Used

- React 18.2.0
- Vite
- CSS3 (Flexbox, Grid, Gradients)

## Author

Created during 21-Day Internship Program - Day 3

## License

This project is open source and available for educational purposes.
