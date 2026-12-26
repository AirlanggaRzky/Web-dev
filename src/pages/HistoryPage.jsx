import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import MobileNav from '../components/MobileNav';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../data/foodData';

export default function HistoryPage() {
  const { activeOrders, historyOrders } = useApp();
  const [filter, setFilter] = useState('all');

  const combined = [
    ...activeOrders.map((o) => ({
      ...o,
      date: o.timeLabel,
      counterparty: o.subtitle,
      isActive: true,
    })),
    ...historyOrders.map((o) => ({ ...o, isActive: false })),
  ].filter((item) => (filter === 'all' ? true : item.type === filter));

  return (
    <>
      <Header variant="home" />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-24 md:pb-12 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-on-surface">Order History</h1>
            <p className="text-body-md text-on-surface-muted mt-1">
              Track your active pickups and completed surplus food saves.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-full bg-surface border border-outline gap-1">
            {['all', 'buying', 'selling'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-label-md capitalize transition-colors ${
                  filter === tab
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {combined.map((order) => (
            <article
              key={`${order.id}-${order.isActive ? 'active' : 'past'}`}
              className="bg-surface border border-outline rounded-md p-4 sm:p-5 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={order.image}
                  alt={order.title}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded object-cover border border-outline shrink-0"
                />
                <div className="min-w-0 flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm ${
                        order.isActive
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-surface-subtle border border-outline text-on-surface-muted'
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="text-label-sm text-on-surface-muted capitalize">
                      {order.type}
                    </span>
                    <span className="text-label-sm text-on-surface-muted tabular-nums">
                      · {order.date}
                    </span>
                  </div>
                  <h2 className="font-headline text-title-md text-on-surface truncate">
                    {order.title}
                  </h2>
                  <p className="text-body-md text-on-surface-muted truncate">
                    {order.counterparty} ·{' '}
                    <span className="font-semibold text-on-surface tabular-nums">
                      {formatRupiah(order.price)}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 pt-3 border-t border-outline sm:pt-0 sm:border-t-0">
                {order.isActive ? (
                  order.type === 'selling' ? (
                    <Link
                      to="/seller-verify"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded bg-primary text-on-primary text-label-lg w-full sm:w-auto"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        qr_code_scanner
                      </span>
                      <span>Verify Code</span>
                    </Link>
                  ) : (
                    <Link
                      to={`/order/${order.id}`}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded bg-primary text-on-primary text-label-lg w-full sm:w-auto"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        qr_code_2
                      </span>
                      <span>Show QR</span>
                    </Link>
                  )
                ) : (
                  <span className="font-mono text-mono-md text-on-surface-muted">{order.code}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>

      <MobileNav />
    </>
  );
}

