import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import MobileNav from '../components/MobileNav';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../data/foodData';

export default function ProfilePage() {
  const { user, location, signOut } = useApp();
  const navigate = useNavigate();

  function handleSignOut() {
    signOut();
    navigate('/login');
  }

  return (
    <>
      <Header variant="home" />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-24 md:pb-12 flex flex-col gap-6">
        {/* Profile Header Card */}
        <section className="bg-surface border border-outline rounded-md p-6 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-outline shrink-0"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-headline text-headline-md text-on-surface">{user.name}</h1>
                {user.verified && (
                  <span
                    className="material-symbols-outlined text-[18px] text-secondary"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                )}
              </div>
              <p className="text-body-md text-on-surface-muted">{user.email}</p>
              <p className="text-label-md text-on-secondary-container mt-1">{location}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded bg-surface-subtle border border-outline text-on-surface hover:bg-error-container hover:text-on-error-container transition-colors text-label-lg"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              logout
            </span>
            <span>Sign Out</span>
          </button>
        </section>

        {/* Impact Stats */}
        <section aria-label="Sustainability Impact" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface border border-outline rounded-md p-5 shadow-[0_4px_16px_rgba(38,63,74,0.06)]">
            <span className="text-label-md text-on-surface-muted">Meals Saved</span>
            <p className="font-headline text-headline-lg text-on-surface mt-1 tabular-nums">
              {user.mealsSaved}
            </p>
          </div>
          <div className="bg-surface border border-outline rounded-md p-5 shadow-[0_4px_16px_rgba(38,63,74,0.06)]">
            <span className="text-label-md text-on-surface-muted">CO₂ Avoided</span>
            <p className="font-headline text-headline-lg text-secondary mt-1 tabular-nums">
              {user.co2SavedKg} kg
            </p>
          </div>
          <div className="bg-surface border border-outline rounded-md p-5 shadow-[0_4px_16px_rgba(38,63,74,0.06)]">
            <span className="text-label-md text-on-surface-muted">Money Saved</span>
            <p className="font-headline text-headline-lg text-on-surface mt-1 tabular-nums">
              {formatRupiah(user.moneySaved)}
            </p>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="bg-surface border border-outline rounded-md divide-y divide-outline shadow-[0_4px_16px_rgba(38,63,74,0.06)]">
          <Link
            to="/post"
            className="flex items-center justify-between p-4 hover:bg-surface-subtle transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[22px] text-secondary" aria-hidden="true">
                add_circle
              </span>
              <span className="text-title-md text-on-surface">Post Surplus Food</span>
            </div>
            <span className="material-symbols-outlined text-[20px] text-on-surface-muted" aria-hidden="true">
              chevron_right
            </span>
          </Link>
          <Link
            to="/seller-verify"
            className="flex items-center justify-between p-4 hover:bg-surface-subtle transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[22px] text-secondary" aria-hidden="true">
                qr_code_scanner
              </span>
              <span className="text-title-md text-on-surface">Verify Buyer Pickup Code</span>
            </div>
            <span className="material-symbols-outlined text-[20px] text-on-surface-muted" aria-hidden="true">
              chevron_right
            </span>
          </Link>
          <Link
            to="/history"
            className="flex items-center justify-between p-4 hover:bg-surface-subtle transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[22px] text-secondary" aria-hidden="true">
                receipt_long
              </span>
              <span className="text-title-md text-on-surface">Order &amp; Selling History</span>
            </div>
            <span className="material-symbols-outlined text-[20px] text-on-surface-muted" aria-hidden="true">
              chevron_right
            </span>
          </Link>
        </section>
      </main>

      <MobileNav />
    </>
  );
}

