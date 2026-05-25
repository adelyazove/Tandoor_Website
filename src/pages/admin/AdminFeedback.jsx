import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../../styles/Admin.css';
import '../../styles/AdminFeedback.css';

import deskImg from '../../assets/Desk_alt.png';
import analysisImg from '../../assets/Line_up.png';
import delivery2Img from '../../assets/package_car (1).png';
import userImg from '../../assets/User.png';
import package2Img from '../../assets/package (1).png';
import messageImg from '../../assets/Message.png';
import searchImg from '../../assets/Search.png';

const AdminFeedback = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem('tandoor_feedbacks');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('Semua');
  const [filterRating, setFilterRating] = useState('Semua');

  useEffect(() => {
    const saved = localStorage.getItem('tandoor_feedbacks');
    if (!saved || JSON.parse(saved).length === 0) {
      const defaultFeedbacks = [
        {
          id: "FB-001",
          nama: "Carlitos Marlitos",
          email: "Carlo@gmail.com",
          rating: 5,
          kategori: "Masukan Umum",
          pesan: "Layanan Tandoor sangat mempermudah sewa traktor! Proses verifikasi cepat dan alat yang disewa dalam kondisi prima.",
          tanggal: "24 April 2026, 14:32"
        },
        {
          id: "FB-002",
          nama: "Robinavitch",
          email: "rrobby@email.com",
          rating: 4,
          kategori: "Saran Fitur",
          pesan: "Tolong tambahkan pilihan asuransi untuk peralatan pertanian saat memesan agar kami sebagai petani merasa lebih tenang.",
          tanggal: "20 April 2026, 09:15"
        },
        {
          id: "FB-003",
          nama: "Sean Demirez",
          email: "sstean.d@email.com",
          rating: 3,
          kategori: "Masalah Teknis",
          pesan: "Aplikasi kadang agak lambat saat mengunggah foto bukti pembayaran. Selebihnya fungsi sewa dan pengiriman sangat baik.",
          tanggal: "15 April 2026, 17:05"
        }
      ];
      localStorage.setItem('tandoor_feedbacks', JSON.stringify(defaultFeedbacks));
      setFeedbacks(defaultFeedbacks);
    }
  }, []);

  const handleDeleteFeedback = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus masukan ini?")) {
      const updated = feedbacks.filter(item => item.id !== id);
      setFeedbacks(updated);
      localStorage.setItem('tandoor_feedbacks', JSON.stringify(updated));
    }
  };

  // Calculations for Stats
  const totalFeedback = feedbacks.length;
  const avgRating = totalFeedback > 0
    ? (feedbacks.reduce((sum, item) => sum + item.rating, 0) / totalFeedback).toFixed(1)
    : '0.0';
  const technicalBugs = feedbacks.filter(item => item.kategori === 'Masalah Teknis').length;
  const positiveFeedbacks = feedbacks.filter(item => item.rating >= 4).length;

  // Filtered feedbacks
  const filteredFeedbacks = feedbacks.filter(item => {
    const matchesSearch =
      item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.pesan.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = filterCategory === 'Semua' || item.kategori === filterCategory;
    const matchesRating = filterRating === 'Semua' || item.rating === parseInt(filterRating);

    return matchesSearch && matchesCategory && matchesRating;
  });

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case 'Masalah Teknis': return 'badge-teknis';
      case 'Layanan Penyewaan': return 'badge-layanan';
      case 'Saran Fitur': return 'badge-saran';
      default: return 'badge-umum';
    }
  };

  return (
    <div className="admin-wrapper">
      {/* Navbar Atas */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="brand-logo">tandoor</div>
          <div className="user-nav-wrapper">
            <div className="user-profile">Admin</div>
            <button className="logout-btn" onClick={() => navigate('/login')}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div className="main-content">
        <header className="page-header">
          <h1>Dashboard Admin</h1>
          <p>Kelola operasional platform dan permintaan pengguna</p>
        </header>

        {/* Stats Section */}
        <section className="stats-container">
          <div className="stat-card">
            <div className="stat-info">
              <span>Total Ulasan</span>
              <h2>{totalFeedback}</h2>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-info">
              <span>Rata-rata Rating</span>
              <h2>{avgRating}</h2>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-info">
              <span>Ulasan Positif</span>
              <h2>{positiveFeedbacks}</h2>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-info">
              <span>Masalah Teknis</span>
              <h2>{technicalBugs}</h2>
            </div>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-btn ${location.pathname === '/admin-dashboard' ? 'active' : ''}`}
            onClick={() => navigate('/admin-dashboard')}>
            Permintaan Sewa <img src={deskImg} alt="Desk" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button
            className={`tab-btn ${location.pathname === '/admin-pengguna' ? 'active' : ''}`}
            onClick={() => navigate('/admin-pengguna')}>
            Pengguna <img src={userImg} alt="User" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button
            className={`tab-btn ${location.pathname === '/admin-delivery' ? 'active' : ''}`}
            onClick={() => navigate('/admin-delivery')}>
            Pengiriman <img src={package2Img} alt="pack" style={{ width: '20px', height: '20px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button
            className={`tab-btn ${location.pathname === '/admin-peralatan' ? 'active' : ''}`}
            onClick={() => navigate('/admin-peralatan')}>
            Peralatan <img src={delivery2Img} alt="Delivery2" style={{ width: '20px', height: '20px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button
            className={`tab-btn ${location.pathname === '/admin-analitik' ? 'active' : ''}`}
            onClick={() => navigate('/admin-analitik')}>
            Analitik <img src={analysisImg} alt="Analysis" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button
            className={`tab-btn ${location.pathname === '/admin-feedback' ? 'active' : ''}`}
            onClick={() => navigate('/admin-feedback')}>
            Feedback <img src={messageImg} alt="Feedback" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
        </div>

        {/* Toolbar: Search and Filter */}
        <div className="feedback-toolbar">
          <div className="feedback-search-wrapper">
            <img src={searchImg} alt="search" className="feedback-search-icon" />
            <input
              type="text"
              placeholder="Cari masukan, nama, atau email..."
              className="feedback-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="feedback-filters">
            <select
              className="feedback-select-filter"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="Semua">Semua Kategori</option>
              <option value="Masukan Umum">Masukan Umum</option>
              <option value="Masalah Teknis">Masalah Teknis</option>
              <option value="Layanan Penyewaan">Layanan Penyewaan</option>
              <option value="Saran Fitur">Saran Fitur</option>
            </select>

            <select
              className="feedback-select-filter"
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
            >
              <option value="Semua">Semua Rating</option>
              <option value="5">5 Bintang</option>
              <option value="4">4 Bintang</option>
              <option value="3">3 Bintang</option>
              <option value="2">2 Bintang</option>
              <option value="1">1 Bintang</option>
            </select>
          </div>
        </div>

        {/* Feedback List */}
        {filteredFeedbacks.length > 0 ? (
          <div className="feedback-grid">
            {filteredFeedbacks.map((item) => (
              <div key={item.id} className="feedback-card">
                <div>
                  <div className="feedback-card-header">
                    <div className="feedback-user-info">
                      <h4 className="feedback-user-name">{item.nama}</h4>
                      <p className="feedback-user-email">{item.email}</p>
                    </div>
                    <span className={`feedback-category-badge ${getCategoryBadgeClass(item.kategori)}`}>
                      {item.kategori}
                    </span>
                  </div>

                  <div className="feedback-card-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        viewBox="0 0 24 24"
                        className={`star-mini ${item.rating >= star ? 'filled' : 'empty'}`}
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>

                  <p className="feedback-card-text">"{item.pesan}"</p>
                </div>

                <div className="feedback-card-footer">
                  <span className="feedback-date">{item.tanggal}</span>
                  <button
                    className="feedback-btn-delete"
                    onClick={() => handleDeleteFeedback(item.id)}
                    title="Hapus masukan"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="feedback-empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="feedback-empty-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 10.742h.01m3.992 0h.01M15.4 15.4h-6.8a1 1 0 01-1-1v-4a1 1 0 011-1h6.8a1 1 0 011 1v4a1 1 0 01-1 1z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            </svg>
            <h3>Tidak ada masukan</h3>
            <p>Belum ada ulasan yang sesuai dengan pencarian atau filter yang diterapkan.</p>
          </div>
        )}
      </div>
      <footer className="footer-spacer"></footer>
    </div>
  );
};

export default AdminFeedback;
