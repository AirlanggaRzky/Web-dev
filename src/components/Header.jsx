import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useApp } from '../context/AppContext';
import { NEIGHBORHOODS } from '../data/foodData';

export default function Header({ variant = 'home' }) {
  const { user, location, setLocation } = useApp();
  const [locationOpen, setLocationOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLocationOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navClass = ({ isActive }) =>
    isActive
      ? 'px-3.5 py-2 rounded-full bg-primary-container text-on-primary-container text-label-lg'
      : 'px-3.5 py-2 rounded-full text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle text-label-lg transition-colors duration-state-change';

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-3">
        {/* Left: Brand or Back + Location */}
        <div className="flex items-center gap-3 sm:gap-5 min-w-0">
          {variant === 'detail' ? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-full bg-surface-subtle border border-outline text-on-surface hover:bg-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_back
              </span>
              <span className="text-label-lg hidden sm:inline">Back</span>
            </button>
          ) : (
            <>
              <Link to="/" className="shrink-0 flex items-center" aria-label="FoodLoop Home">
                <Logo />
              </Link>
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setLocationOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-full bg-surface-subtle border border-outline text-on-surface hover:bg-primary-container transition-colors duration-state-change max-w-[180px] sm:max-w-none"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-on-secondary-container shrink-0"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span className="text-label-md truncate">{location}</span>
                  <span
                    className="material-symbols-outlined text-[16px] text-on-surface-muted shrink-0"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {locationOpen && (
                  <div className="absolute left-0 mt-2 w-64 bg-surface border border-outline rounded-md shadow-lg py-1.5 z-50">
                    {NEIGHBORHOODS.map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => {
                          setLocation(area);
                          setLocationOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-body-md flex items-center justify-between hover:bg-surface-subtle transition-colors ${
                          area === location ? 'bg-primary-container/60 font-semibold text-on-surface' : 'text-on-surface-muted'
                        }`}
                      >
                        <span className="truncate">{area}</span>
                        {area === location && (
                          <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
                            check
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 lg:gap-2 lg:absolute lg:left-1/2 lg:-translate-x-1/2"
        >
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/history" className={navClass}>
            History
          </NavLink>
          <NavLink to="/post" className={navClass}>
            Post
          </NavLink>
          <NavLink to="/profile" className={navClass}>
            Profile
          </NavLink>
        </nav>

        {/* Global Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/profile"
            className="inline-flex items-center gap-2 rounded-full p-0.5 border border-outline hover:border-primary transition-colors"
            aria-label={user.name}
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}

