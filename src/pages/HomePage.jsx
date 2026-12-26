import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import MobileNav from '../components/MobileNav';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../data/foodData';

export default function HomePage() {
  const { activeOrders, listings, location } = useApp();
  const [slideIndex, setSlideIndex] = useState(0);

  const safeIndex = Math.max(0, Math.min(slideIndex, Math.max(0, activeOrders.length - 1)));
  const currentOrder = activeOrders[safeIndex];

  return (
    <>
      <Header variant="home" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-24 md:pb-12 flex flex-col gap-8">
        {/* Active Order & Selling Widget */}
        <section aria-label="Active Orders and Listings" className="w-full">
          {activeOrders.length > 0 && currentOrder ? (
            <article className="bg-surface border border-outline rounded-md p-4 sm:p-5 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col gap-3.5">
              {/* Carousel Header: Counter + Prev/Next */}
              <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-outline">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-headline text-title-md text-on-surface truncate">
                    Active Activity
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-subtle border border-outline text-label-sm text-on-surface-muted tabular-nums shrink-0">
                    {safeIndex + 1} / {activeOrders.length}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                    disabled={safeIndex === 0}
                    aria-label="Previous item"
                    className="w-9 h-9 rounded-full bg-surface-subtle border border-outline text-on-surface hover:bg-primary-container disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-surface-subtle transition-colors duration-state-change inline-flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((i) => Math.min(activeOrders.length - 1, i + 1))}
                    disabled={safeIndex === activeOrders.length - 1}
                    aria-label="Next item"
                    className="w-9 h-9 rounded-full bg-surface-subtle border border-outline text-on-surface hover:bg-primary-container disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-surface-subtle transition-colors duration-state-change inline-flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>

              {/* Active Slide */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <img
                    src={currentOrder.image}
                    alt={currentOrder.title}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded object-cover shrink-0 border border-outline"
                  />
                  <div className="min-w-0 flex-1 flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                        {currentOrder.status}
                      </span>
                      <span className="text-label-sm text-on-surface-muted tabular-nums">
                        {currentOrder.timeLabel}
                      </span>
                    </div>
                    <h1 className="font-headline text-title-lg text-on-surface truncate">
                      {currentOrder.title}
                    </h1>
                    <p className="text-label-md text-on-surface-muted truncate">
                      {currentOrder.subtitle}
                    </p>
                  </div>
                </div>

                <footer className="flex items-center gap-2.5 pt-3 border-t border-outline sm:pt-0 sm:border-t-0 sm:shrink-0">
                  {currentOrder.type === 'selling' ? (
                    <Link
                      to="/seller-verify"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-primary text-on-primary font-body text-label-lg hover:opacity-95 transition-opacity duration-state-change w-full sm:w-auto whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        qr_code_scanner
                      </span>
                      <span>Scan &amp; Input Code</span>
                    </Link>
                  ) : (
                    <Link
                      to={`/order/${currentOrder.id}`}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-primary text-on-primary font-body text-label-lg hover:opacity-95 transition-opacity duration-state-change w-full sm:w-auto whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        qr_code_2
                      </span>
                      <span>Show Pickup QR</span>
                    </Link>
                  )}
                </footer>
              </div>
            </article>
          ) : (
            <article className="bg-surface border border-outline rounded-md p-5 sm:p-6 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
                  <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                    lunch_dining
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-title-lg text-on-surface">
                    What are you craving today?
                  </h2>
                  <p className="text-body-md text-on-surface-muted mt-0.5">
                    Reserve a surplus box before evening pickup windows close.
                  </p>
                </div>
              </div>
              <a
                href="#recommended-heading"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded bg-primary text-on-primary text-label-lg w-full md:w-auto shrink-0"
              >
                <span>Browse Surplus Food</span>
              </a>
            </article>
          )}
        </section>

        {/* Recommended For You */}
        <section aria-labelledby="recommended-heading" className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="recommended-heading" className="font-headline text-headline-md text-on-surface">
              Recommended For You
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {listings.map((item) => (
              <Link
                key={item.id}
                to={`/food/${item.id}`}
                className="group bg-surface border border-outline rounded-md overflow-hidden shadow-[0_4px_16px_rgba(38,63,74,0.06)] hover:-translate-y-0.5 transition-transform duration-state-change flex flex-col h-full"
              >
                <div className="relative aspect-[4/3] bg-surface-subtle overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex flex-col gap-2 flex-1 justify-between">
                  <div>
                    <h3 className="font-headline text-title-md text-on-surface">{item.title}</h3>
                    <p className="text-body-md text-on-surface-muted mt-0.5">
                      {item.sellerName} · {item.distance} · ★ {item.rating.toFixed(1)}
                    </p>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-outline">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="font-headline text-title-lg text-on-surface">
                        {formatRupiah(item.price)}
                      </span>
                    </div>
                    <span className="text-label-md text-on-secondary-container">
                      {item.pickupTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* End of Recommendations */}
          <div className="pt-6 pb-2 flex flex-col items-center justify-center gap-2 text-center">
            <div className="w-full flex items-center gap-4">
              <span className="flex-1 h-px bg-outline" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-outline text-label-md text-on-surface-muted">
                <span
                  className="material-symbols-outlined text-[16px] text-on-secondary-container"
                  aria-hidden="true"
                >
                  eco
                </span>
                End of recommendations
              </span>
              <span className="flex-1 h-px bg-outline" aria-hidden="true" />
            </div>
            <p className="text-body-md text-on-surface-muted">
              You&apos;ve seen all surplus food boxes near {location}.
            </p>
          </div>
        </section>
      </main>

      <MobileNav />
    </>
  );
}

