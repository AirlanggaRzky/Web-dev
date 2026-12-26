import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import { useApp } from '../context/AppContext';
import { LOGIN_HERO_IMAGE } from '../data/foodData';

export default function LoginPage() {
  const { signIn } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('nadia.kusuma@foodloop.id');
  const [password, setPassword] = useState('••••••••');

  function handleSubmit(e) {
    e.preventDefault();
    signIn(email);
    navigate('/');
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background text-on-background">
      <main className="w-full max-w-md lg:max-w-5xl bg-surface border border-outline rounded-lg overflow-hidden shadow-[0_12px_32px_rgba(38,63,74,0.08)] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Column */}
        <div className="hidden lg:block lg:col-span-6 relative min-h-[240px] lg:min-h-[600px] bg-surface-subtle">
          <img
            src={LOGIN_HERO_IMAGE}
            alt="Freshly baked pastries and surplus food bags at a local bakery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 bg-on-surface/85 text-surface flex flex-col gap-2">
            <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-label-md">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                eco
              </span>
              Zero Food Waste Community
            </span>
            <h2 className="font-headline text-headline-md text-surface text-balance">
              Save quality meals at up to 60% off from local bakeries and kitchens.
            </h2>
          </div>
        </div>

        {/* Right Auth Form Column */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center gap-6">
          <div className="flex flex-col items-start gap-4">
            <Link to="/" aria-label="Return to FoodLoop Home">
              <Logo />
            </Link>
            <div>
              <h1 className="font-headline text-headline-lg text-on-surface">Welcome back</h1>
              <p className="text-body-md text-on-surface-muted mt-1">
                Sign in to reserve surplus food boxes or manage your kitchen listings.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-label-lg text-on-surface">Email Address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-h-[44px] px-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-lg text-on-surface">Password</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="min-h-[44px] px-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
            </label>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded bg-primary text-on-primary font-body text-label-lg shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>Sign In</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </form>

          <p className="text-label-md text-on-surface-muted text-center">
            Demo account pre-filled for Kemang, Jakarta Selatan.
          </p>
        </div>
      </main>
    </div>
  );
}

