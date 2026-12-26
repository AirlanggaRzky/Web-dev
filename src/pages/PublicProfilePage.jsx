import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import MobileNav from '../components/MobileNav';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../data/foodData';

export default function PublicProfilePage() {
  const { sellerId } = useParams();
  const { listings } = useApp();

  const sellerListings = listings.filter((item) => item.sellerId === sellerId);
  const seller = sellerListings[0] || listings[0];

  return (
    <>
      <Header variant="detail" />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-24 md:pb-12 flex flex-col gap-8">
        <section className="bg-surface border border-outline rounded-md p-6 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={seller.image}
              alt={seller.sellerName}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-outline shrink-0"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-headline text-headline-md text-on-surface">
                  {seller.sellerName}
                </h1>
                <span
                  className="material-symbols-outlined text-[18px] text-secondary"
                  aria-hidden="true"
                >
                  verified
                </span>
              </div>
              <p className="text-body-md text-on-surface-muted mt-0.5">
                ★ {seller.rating.toFixed(1)} ({seller.reviewCount} reviews) · {seller.sellerLocation}
              </p>
              <p className="text-label-md text-on-secondary-container mt-1">
                Active FoodLoop Partner Kitchen
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-on-surface">
            Available Surplus Boxes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(sellerListings.length > 0 ? sellerListings : [seller]).map((item) => (
              <Link
                key={item.id}
                to={`/food/${item.id}`}
                className="group bg-surface border border-outline rounded-md overflow-hidden shadow-[0_4px_16px_rgba(38,63,74,0.06)] hover:-translate-y-0.5 transition-transform duration-state-change flex flex-col"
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
                      {item.portionsLeft} portions left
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

