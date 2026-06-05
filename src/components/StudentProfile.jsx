import React from 'react';

const StudentProfile = ({ studentName, course, collegeName }) => {
  return (
    <section className="student-profile">
      <div className="profile-card">
        <h2>Student Information</h2>
        <div className="profile-item">
          <label>Student Name:</label>
          <p>{studentName}</p>
        </div>
        <div className="profile-item">
          <label>Course:</label>
          <p>{course}</p>
        </div>
        <div className="profile-item">
          <label>College Name:</label>
          <p>{collegeName}</p>
        </div>
      </div>
    </section>
  );
};

export default StudentProfile;
