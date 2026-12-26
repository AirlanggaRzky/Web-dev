import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import MobileNav from '../components/MobileNav';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../data/foodData';

export default function FoodDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { listings, reserveListing, location } = useApp();

  const listing = listings.find((item) => item.id === id) || listings[0];
  const moreListings = listings.filter((item) => item.id !== listing.id).slice(0, 4);
  const cityShort = location.split(',')[0];

  function handleBuy() {
    const newOrder = reserveListing(listing);
    navigate(`/order/${newOrder.id}`);
  }

  return (
    <>
      <Header variant="detail" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-24 md:pb-12 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Photography & Pickup Info */}
          <div className="md:col-span-6 lg:col-span-7 flex flex-col gap-6">
            <div className="relative rounded-md overflow-hidden border border-outline bg-surface shadow-[0_4px_16px_rgba(38,63,74,0.06)] aspect-[4/3]">
              <img
                src={listing.image}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            </div>

            <section className="bg-surface border border-outline rounded-md p-5 shadow-[0_4px_16px_rgba(38,63,74,0.06)]">
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    schedule
                  </span>
                </span>
                <div className="min-w-0">
                  <h2 className="font-headline text-title-md text-on-surface">Pickup Window</h2>
                  <p className="text-body-md text-on-surface-muted mt-0.5 tabular-nums">
                    {listing.pickupWindow}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right: Details & Purchase Card */}
          <div className="md:col-span-6 lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface border border-outline rounded-md p-6 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <h1 className="font-headline text-headline-lg text-on-surface text-balance">
                  {listing.title}
                </h1>
                <Link
                  to={`/public-profile/${listing.sellerId}`}
                  className="inline-flex items-center gap-3 group self-start"
                >
                  <img
                    src={listing.image}
                    alt={listing.sellerName}
                    className="w-10 h-10 rounded-full object-cover border border-outline shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-body-md text-on-surface group-hover:underline">
                        {listing.sellerName}
                      </span>
                      <span
                        className="material-symbols-outlined text-[16px] text-on-secondary-container shrink-0"
                        aria-hidden="true"
                      >
                        verified
                      </span>
                    </div>
                    <div className="text-label-md text-on-surface-muted tabular-nums">
                      ★ {listing.rating.toFixed(1)} ({listing.reviewCount} reviews) · {listing.distance}
                    </div>
                  </div>
                </Link>
              </div>

              <p className="text-body-md text-on-surface-muted text-pretty">
                {listing.description}
              </p>

              {/* Expiry Info */}
              <div className="flex items-center gap-2.5 p-3.5 rounded bg-surface-subtle border border-outline">
                <span
                  className="material-symbols-outlined text-[20px] text-on-secondary-container shrink-0"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <span className="text-body-md text-on-surface">{listing.expiryNote}</span>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between py-4 border-y border-outline">
                <div className="flex flex-col">
                  <span className="text-label-md text-on-surface-muted">Surplus Price</span>
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="font-headline text-headline-lg text-on-surface">
                      {formatRupiah(listing.price)}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-md tabular-nums">
                  {listing.portionsLeft} left
                </span>
              </div>

              <button
                type="button"
                onClick={handleBuy}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded bg-primary text-on-primary font-body text-label-lg shadow-sm hover:opacity-95 transition-opacity duration-state-change w-full tabular-nums"
              >
                <span>Buy</span>
              </button>

              <p className="text-label-md text-on-surface-muted text-center">
                Pickup location is shared after reservation. Show your QR code before{' '}
                {listing.pickupTime}.
              </p>
            </div>
          </div>
        </div>

        {/* More Surplus Near You */}
        <section aria-labelledby="more-surplus-heading" className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="more-surplus-heading" className="font-headline text-headline-md text-on-surface">
              More Surplus Near {cityShort}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {moreListings.map((item) => (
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
                      {item.sellerName} · {item.distance}
                    </p>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-outline tabular-nums">
                    <span className="font-headline text-title-lg text-on-surface">
                      {formatRupiah(item.price)}
                    </span>
                    <span className="text-label-md text-on-secondary-container">
                      {item.pickupTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <MobileNav />
    </>
  );
}

