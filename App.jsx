
import React from 'react'
import { Route, Routes, BrowserRouter as Router, Navigate } from 'react-router-dom'
import ScrollToTop from '@/components/ScrollToTop'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Toaster } from '@/components/ui/toaster'
import HomePage from '@/pages/HomePage'
import AboutUs from '@/pages/AboutUs'
import OurOEMs from '@/pages/OurOEMs'
import ContactUs from '@/pages/ContactUs'
import Products from '@/pages/Products'
import ProductListing from '@/pages/ProductListing'
import AdminLogin from '@/pages/AdminLogin'
import AdminDashboard from '@/pages/AdminDashboard'
import ProtectedAdminRoute from '@/components/ProtectedAdminRoute'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import ChatbotWidget from '@/components/ChatbotWidget'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          } />

          {/* Public Routes */}
          <Route path="*" element={
            <>
              <Header />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutUs />} />
                  <Route path="/oems" element={<OurOEMs />} />
                  <Route path="/contact" element={<ContactUs />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:category" element={<ProductListing />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <Footer />
              <WhatsAppWidget />
              <ChatbotWidget />
            </>
          } />
        </Routes>
      </div>
      <Toaster />
    </Router>
  )
}

export default App
