import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, MessageSquare, NotebookPen, BookOpen, Map } from 'lucide-react';
import { useCourse } from '../hooks/useCourseState';

const NAV_ITEMS = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/chat', icon: MessageSquare, label: 'Chat' },
  { to: '/revision', icon: NotebookPen, label: 'Revision' },
  { to: '/lectures', icon: BookOpen, label: 'Slides' },
  { to: '/map', icon: Map, label: 'Map' },
];

export function BottomNav() {
  const { selectedSlide } = useCourse();

  // Hide the nav while a lecture slide drawer is open so it never
  // covers the Prev / Next navigation controls at the bottom.
  if (selectedSlide) return null;

  return (
    <nav className="bottom-nav" aria-label="Bottom Navigation">
      {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => `bottom-nav-item${isActive ? ' active' : ''}`}
          id={`bottom-nav-${label.toLowerCase()}`}
          aria-label={label}
        >
          <div className="bottom-nav-icon">
            <Icon size={17} />
          </div>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
