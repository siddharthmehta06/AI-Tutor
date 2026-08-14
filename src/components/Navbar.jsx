import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { courseInfo } from '../data/courseData';
import { useCourse } from '../hooks/useCourseState';

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { pageBackHandler } = useCourse();

  const isHome = location.pathname === '/';

  const handleBack = () => {
    if (pageBackHandler) {
      pageBackHandler();
    } else {
      navigate(-1);
    }
  };

  return (
    <header className="navbar-header" role="banner">
      <div className="navbar-left">
        {/* Back arrow — only on inner pages, inside the main header */}
        {!isHome && (
          <button
            className="btn btn-icon"
            onClick={handleBack}
            aria-label="Go Back"
            id="nav-back-button"
          >
            <ArrowLeft size={18} />
          </button>
        )}

        {/* Logo */}
        <img
          src="/logo.jpg"
          alt="AI Tutor Logo"
          className="navbar-logo"
          id="navbar-logo"
        />

        {/* Course info */}
        <div className="navbar-title-container">
          <span className="navbar-title" id="course-title-nav">
            {courseInfo.code}: {courseInfo.title}
          </span>
          <span className="navbar-subtitle" id="course-subtitle-nav">
            AI Course Tutor · {courseInfo.instructor}
          </span>
        </div>
      </div>
    </header>
  );
}
