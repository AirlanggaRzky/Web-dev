import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import HomePage from './pages/HomePage';
import FoodDetailPage from './pages/FoodDetailPage';
import OrderPage from './pages/OrderPage';
import LoginPage from './pages/LoginPage';
import HistoryPage from './pages/HistoryPage';
import PostPage from './pages/PostPage';
import ProfilePage from './pages/ProfilePage';
import SellerVerifyPage from './pages/SellerVerifyPage';
import PublicProfilePage from './pages/PublicProfilePage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/food/:id" element={<FoodDetailPage />} />
          <Route path="/order/:orderId" element={<OrderPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/post" element={<PostPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/seller-verify" element={<SellerVerifyPage />} />
          <Route path="/public-profile/:sellerId" element={<PublicProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

