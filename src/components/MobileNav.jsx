import React from 'react';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/history', label: 'History', icon: 'receipt_long' },
  { to: '/post', label: 'Post', icon: 'add_circle' },
  { to: '/profile', label: 'Profile', icon: 'person' },
];

export default function MobileNav() {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="flex md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-outline justify-around items-center px-2 py-1.5"
    >
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center min-w-[56px] min-h-[48px] ${
              isActive ? 'text-on-surface' : 'text-on-surface-muted'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className="material-symbols-outlined text-[22px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="text-label-sm">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

