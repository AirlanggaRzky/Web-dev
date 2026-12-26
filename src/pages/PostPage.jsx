import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import MobileNav from '../components/MobileNav';
import { useApp } from '../context/AppContext';

export default function PostPage() {
  const { addListing, location } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    category: 'Bakery',
    price: '20000',
    portions: '2',
    pickupTime: '20:30 WIB',
    pickupWindow: 'Today, 19:30 – 20:30 WIB',
    address: `Jl. Kemang Timur No. 12, ${location}`,
    description: '',
  });

  function handleChange(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const created = addListing(form);
    navigate(`/food/${created.id}`);
  }

  return (
    <>
      <Header variant="home" />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-24 md:pb-12 flex flex-col gap-6">
        <div>
          <h1 className="font-headline text-headline-lg text-on-surface">Post Surplus Food</h1>
          <p className="text-body-md text-on-surface-muted mt-1">
            Share extra portions from your kitchen or bakery with neighbors nearby.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-surface border border-outline rounded-md p-6 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col gap-5"
        >
          <label className="flex flex-col gap-1.5">
            <span className="text-label-lg text-on-surface">Box Title</span>
            <input
              type="text"
              required
              value={form.title}
              onChange={handleChange('title')}
              placeholder="e.g. Evening Bakery Surprise Box"
              className="min-h-[44px] px-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-label-lg text-on-surface">Category</span>
              <select
                value={form.category}
                onChange={handleChange('category')}
                className="min-h-[44px] px-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary"
              >
                <option value="Bakery">Bakery</option>
                <option value="Rice & Meals">Rice &amp; Meals</option>
                <option value="Cafe & Drinks">Cafe &amp; Drinks</option>
                <option value="Desserts">Desserts</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-lg text-on-surface">Surplus Price (Rp)</span>
              <input
                type="number"
                required
                min="5000"
                step="1000"
                value={form.price}
                onChange={handleChange('price')}
                className="min-h-[44px] px-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary tabular-nums"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-lg text-on-surface">Portions</span>
              <input
                type="number"
                required
                min="1"
                max="20"
                value={form.portions}
                onChange={handleChange('portions')}
                className="min-h-[44px] px-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary tabular-nums"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-label-lg text-on-surface">Pickup Window</span>
              <input
                type="text"
                required
                value={form.pickupWindow}
                onChange={handleChange('pickupWindow')}
                className="min-h-[44px] px-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-lg text-on-surface">Pickup Cutoff</span>
              <input
                type="text"
                required
                value={form.pickupTime}
                onChange={handleChange('pickupTime')}
                className="min-h-[44px] px-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-label-lg text-on-surface">Pickup Address</span>
            <input
              type="text"
              required
              value={form.address}
              onChange={handleChange('address')}
              className="min-h-[44px] px-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-label-lg text-on-surface">What&apos;s Inside</span>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={handleChange('description')}
              placeholder="Describe the items, dietary notes, and freshness..."
              className="p-3.5 rounded bg-surface-subtle border border-outline text-body-md text-on-surface focus:border-primary focus:ring-primary"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded bg-primary text-on-primary font-body text-label-lg shadow-sm hover:opacity-95 transition-opacity"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              add_circle
            </span>
            <span>Publish Surplus Box</span>
          </button>
        </form>
      </main>

      <MobileNav />
    </>
  );
}

