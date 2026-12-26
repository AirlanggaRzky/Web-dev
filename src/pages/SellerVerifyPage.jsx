import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import MobileNav from '../components/MobileNav';
import { useApp } from '../context/AppContext';

export default function SellerVerifyPage() {
  const { activeOrders, verifySellerPickup } = useApp();
  const pendingSellOrders = activeOrders.filter((o) => o.type === 'selling');

  const [code, setCode] = useState(pendingSellOrders[0]?.code || '');
  const [result, setResult] = useState(null);

  function handleVerify(e) {
    e.preventDefault();
    const matched = verifySellerPickup(code);
    if (matched) {
      setResult({ ok: true, order: matched });
      setCode('');
    } else {
      setResult({ ok: false });
    }
  }

  return (
    <>
      <Header variant="detail" />

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 pb-24 md:pb-12 flex flex-col gap-6">
        <div>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Verify Buyer Pickup
          </h1>
          <p className="text-body-md text-on-surface-muted mt-1">
            Enter the buyer&apos;s pickup code to complete the handover.
          </p>
        </div>

        <form
          onSubmit={handleVerify}
          className="bg-surface border border-outline rounded-md p-6 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col gap-4"
        >
          <label className="flex flex-col gap-1.5">
            <span className="text-label-lg text-on-surface">Pickup Code</span>
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. FL-7310-KMG"
              className="min-h-[48px] px-4 rounded bg-surface-subtle border border-outline font-mono text-title-lg text-on-surface uppercase tracking-wider focus:border-primary focus:ring-primary"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded bg-primary text-on-primary font-body text-label-lg shadow-sm hover:opacity-95 transition-opacity"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              verified
            </span>
            <span>Confirm Handover</span>
          </button>

          {result?.ok && (
            <div className="p-4 rounded bg-secondary-container text-on-secondary-container flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-body-md">
                  Pickup verified for {result.order.title}
                </p>
                <p className="text-label-md">{result.order.subtitle} · Moved to History</p>
              </div>
              <Link to="/history" className="text-label-lg underline shrink-0">
                View History
              </Link>
            </div>
          )}

          {result && !result.ok && (
            <div className="p-4 rounded bg-error-container text-on-error-container text-body-md">
              No active selling order matched that code. Check the code and try again.
            </div>
          )}
        </form>

        {pendingSellOrders.length > 0 && (
          <section className="bg-surface border border-outline rounded-md p-5 shadow-[0_4px_16px_rgba(38,63,74,0.06)] flex flex-col gap-3">
            <h2 className="font-headline text-title-md text-on-surface">
              Waiting for Pickup ({pendingSellOrders.length})
            </h2>
            {pendingSellOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between gap-3 p-3 rounded bg-surface-subtle border border-outline"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-body-md text-on-surface truncate">
                    {order.title}
                  </p>
                  <p className="text-label-md text-on-surface-muted">{order.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCode(order.code)}
                  className="font-mono text-mono-md px-3 py-1.5 rounded bg-primary-container text-on-primary-container shrink-0"
                >
                  {order.code}
                </button>
              </div>
            ))}
          </section>
        )}
      </main>

      <MobileNav />
    </>
  );
}

