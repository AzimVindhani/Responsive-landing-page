import React from 'react';
import Header from './components/Header';
import StudentProfile from './components/StudentProfile';
import Skills from './components/Skills';
import Footer from './components/Footer';
import './styles/App.css';
import './styles/components.css';

function App() {
  // Sample student data
  const studentData = {
    name: 'John Doe',
    course: 'Bachelor of Technology in Computer Science',
    college: 'ABC University'
  };

  const skillsList = [
    'JavaScript',
    'React.js',
    'HTML & CSS',
    'Node.js',
    'Problem Solving',
    'Web Development',
    'Git & GitHub',
    'Responsive Design'
  ];

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <StudentProfile 
          studentName={studentData.name}
          course={studentData.course}
          collegeName={studentData.college}
        />
        <Skills skillsList={skillsList} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
