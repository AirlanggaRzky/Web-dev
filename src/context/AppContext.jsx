import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_ACTIVE_ORDERS,
  INITIAL_HISTORY_ORDERS,
  INITIAL_LISTINGS,
  NEIGHBORHOODS,
  USER_AVATAR,
} from '../data/foodData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Nadia Kusuma',
    email: 'nadia.kusuma@foodloop.id',
    phone: '+62 812-3456-7890',
    neighborhood: NEIGHBORHOODS[0],
    avatar: USER_AVATAR,
    mealsSaved: 24,
    co2SavedKg: 18.5,
    moneySaved: 420000,
    verified: true,
  });

  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [location, setLocation] = useState(NEIGHBORHOODS[0]);
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [activeOrders, setActiveOrders] = useState(INITIAL_ACTIVE_ORDERS);
  const [historyOrders, setHistoryOrders] = useState(INITIAL_HISTORY_ORDERS);

  function reserveListing(listing) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const newOrder = {
      id: `FL-2026-${num}`,
      code: `FL-${num}-KMG`,
      type: 'buying',
      status: 'Ready for Pickup',
      timeLabel: `Before ${listing.pickupTime}`,
      countdown: '00:45:00 remaining',
      expiryText: `Order expires today at ${listing.pickupTime}. Uncollected surplus boxes are donated or discarded after closing and cannot be refunded.`,
      listingId: listing.id,
      title: listing.title,
      subtitle: `${listing.sellerName} · ${listing.sellerLocation}`,
      sellerName: listing.sellerName,
      address: listing.pickupAddress,
      price: listing.price,
      image: listing.image,
    };

    setActiveOrders((prev) => [newOrder, ...prev]);
    setListings((prev) =>
      prev.map((item) =>
        item.id === listing.id && item.portionsLeft > 1
          ? { ...item, portionsLeft: item.portionsLeft - 1 }
          : item
      )
    );
    return newOrder;
  }

  function addListing(newItem) {
    const created = {
      id: `${newItem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      sellerId: 'nadia-kusuma',
      sellerName: user.name,
      sellerLocation: location.split(',')[0],
      pickupAddress: newItem.address || 'Jl. Kemang Timur No. 12, Jakarta Selatan',
      distance: '0.2 km',
      rating: 5.0,
      reviewCount: 12,
      price: Number(newItem.price) || 20000,
      pickupTime: newItem.pickupTime || '20:30 WIB',
      pickupWindow: newItem.pickupWindow || 'Today, 19:30 – 20:30 WIB',
      expiryNote: newItem.expiryNote || 'Safe to consume · Best enjoyed tonight',
      description: newItem.description,
      image: newItem.image || INITIAL_LISTINGS[0].image,
      category: newItem.category || 'Bakery',
      portionsLeft: Number(newItem.portions) || 2,
    };
    setListings((prev) => [created, ...prev]);
    return created;
  }

  function verifySellerPickup(code) {
    const normalized = code.trim().toUpperCase();
    const match = activeOrders.find(
      (o) => o.type === 'selling' && o.code.toUpperCase() === normalized
    );
    if (!match) return null;

    setActiveOrders((prev) => prev.filter((o) => o.id !== match.id));
    setHistoryOrders((prev) => [
      {
        id: match.id,
        code: match.code,
        type: 'selling',
        status: 'Completed',
        date: 'Just now',
        title: match.title,
        counterparty: match.subtitle,
        price: match.price,
        image: match.image,
      },
      ...prev,
    ]);
    return match;
  }

  function signIn(email) {
    setIsAuthenticated(true);
    if (email) {
      setUser((prev) => ({ ...prev, email }));
    }
  }

  function signOut() {
    setIsAuthenticated(false);
  }

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated,
        signIn,
        signOut,
        location,
        setLocation,
        listings,
        activeOrders,
        historyOrders,
        reserveListing,
        addListing,
        verifySellerPickup,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

