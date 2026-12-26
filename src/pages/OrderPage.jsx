import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import MobileNav from '../components/MobileNav';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../data/foodData';

export default function OrderPage() {
  const { orderId } = useParams();
  const { activeOrders } = useApp();

  const order =
    activeOrders.find((o) => o.id === orderId) ||
    activeOrders.find((o) => o.type === 'buying') ||
    activeOrders[0];

  function handleOpenDirections() {
    if (!order?.address) return;
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.address)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <>
      <Header variant="detail" />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 pb-24 md:pb-12 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-headline text-headline-lg text-on-surface mt-1">
              Pickup Pass &amp; QR Code
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-md">
              {order.status}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* QR Code Card */}
          <section className="md:col-span-6 bg-surface border border-outline rounded-md p-6 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col items-center justify-center text-center gap-5">
            <div className="p-4 rounded-md bg-surface border-2 border-outline">
              <svg
                viewBox="0 0 120 120"
                className="w-48 h-48 sm:w-56 sm:h-56 text-on-surface"
                role="img"
                aria-label={`Pickup QR Code for Order ${order.id}`}
              >
                <rect width="120" height="120" fill="#FFFFFF" />
                <rect x="8" y="8" width="32" height="32" fill="none" stroke="#263F4A" strokeWidth="6" />
                <rect x="17" y="17" width="14" height="14" fill="#263F4A" />
                <rect x="80" y="8" width="32" height="32" fill="none" stroke="#263F4A" strokeWidth="6" />
                <rect x="89" y="17" width="14" height="14" fill="#263F4A" />
                <rect x="8" y="80" width="32" height="32" fill="none" stroke="#263F4A" strokeWidth="6" />
                <rect x="17" y="89" width="14" height="14" fill="#263F4A" />
                <rect x="48" y="8" width="8" height="8" fill="#263F4A" />
                <rect x="64" y="8" width="8" height="8" fill="#263F4A" />
                <rect x="48" y="24" width="16" height="8" fill="#263F4A" />
                <rect x="8" y="48" width="8" height="16" fill="#263F4A" />
                <rect x="24" y="56" width="16" height="8" fill="#263F4A" />
                <rect x="48" y="48" width="24" height="24" rx="4" fill="#438C76" />
                <rect x="56" y="56" width="8" height="8" fill="#FFFFFF" />
                <rect x="80" y="48" width="8" height="16" fill="#263F4A" />
                <rect x="96" y="56" width="16" height="8" fill="#263F4A" />
                <rect x="48" y="80" width="8" height="16" fill="#263F4A" />
                <rect x="64" y="88" width="16" height="8" fill="#263F4A" />
                <rect x="88" y="80" width="8" height="8" fill="#263F4A" />
                <rect x="104" y="80" width="8" height="16" fill="#263F4A" />
                <rect x="48" y="104" width="16" height="8" fill="#263F4A" />
                <rect x="80" y="104" width="24" height="8" fill="#263F4A" />
              </svg>
            </div>

            <div className="flex flex-col items-center gap-2.5">
              <p className="font-headline text-title-md text-on-surface">
                Show this QR code to the seller when collecting your order.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-subtle border border-outline">
                <span className="text-label-md text-on-surface-muted">CODE</span>
                <span className="font-mono text-headline-md text-on-surface tracking-wider tabular-nums">
                  {order.code}
                </span>
              </div>
            </div>
          </section>

          {/* Order Summary & Countdown */}
          <section className="md:col-span-6 bg-surface border border-outline rounded-md p-6 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col justify-between gap-5">
            <div className="flex items-center gap-4 pb-4 border-b border-outline">
              <img
                src={order.image}
                alt={order.title}
                className="w-20 h-20 rounded object-cover border border-outline shrink-0"
              />
              <div className="min-w-0">
                <h2 className="font-headline text-title-lg text-on-surface">{order.title}</h2>
                <p className="text-body-md text-on-surface-muted">
                  Surplus Box · {formatRupiah(order.price)}
                </p>
                <p className="text-label-md text-on-secondary-container mt-1">
                  {order.sellerName}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[20px] text-on-secondary-container mt-0.5"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <span className="text-label-md text-on-surface-muted block">Pickup Location</span>
                  <span className="text-body-md text-on-surface">{order.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[20px] text-on-primary-container mt-0.5"
                  aria-hidden="true"
                >
                  timer
                </span>
                <div>
                  <span className="text-label-md text-on-surface-muted block">Pickup Countdown</span>
                  <span className="font-mono text-title-lg text-on-surface tabular-nums">
                    {order.countdown}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded bg-error-container text-on-error-container flex items-start gap-2.5">
              <span
                className="material-symbols-outlined text-[20px] shrink-0 mt-0.5"
                aria-hidden="true"
              >
                info
              </span>
              <p className="text-label-md">
                {order.expiryText ||
                  'Uncollected surplus boxes are donated or discarded after closing and cannot be refunded.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleOpenDirections}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded bg-primary text-on-primary text-label-lg flex-1 hover:opacity-95 transition-opacity"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  directions
                </span>
                <span>Open Directions</span>
              </button>
            </div>
          </section>
        </div>
      </main>

      <MobileNav />
    </>
  );
}

