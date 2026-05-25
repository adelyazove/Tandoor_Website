import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../../styles/Admin.css';

import packageImg from '../../assets/package.png';
import groupImg from '../../assets/Group_light.png';
import timeImg from '../../assets/Time.png';
import deliveryImg from '../../assets/package_car.png';
import deskImg from '../../assets/Desk_alt.png';
import userImg from '../../assets/User.png';
import delivery2Img from '../../assets/package_car (1).png';
import analysisImg from '../../assets/Line_up.png';
import paymentImg from '../../assets/Arhive_alt_add.png';
import package2Img from '../../assets/package (1).png';
import messageImg from '../../assets/Message.png';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [rentals, setRentals] = useState([
    { 
      id: 1, 
      status: 'Pending', 
      equipment: 'John Deere 5075E Tractor', 
      customer: 'Robinavitch', 
      email: 'rrobby@gmail.com', 
      date: '2 Maret 2026',
      farm: 'Lahan Jagung',
      alamat: 'Jl. Wayang Kulit, Surabaya',
      total: 'Rp 1.200.000'
    },
    { 
      id: 2, 
      status: 'Pending', 
      equipment: 'Kubota L4400', 
      customer: 'Sean Demirez', 
      email: 'sstean.d@gmail.com', 
      date: '3 Maret 2026',
      farm: 'Lahan Padi',
      alamat: 'Jl. Raya Mulyosari No. 10, Surabaya',
      total: 'Rp 5.000.000'
    },
    { id: 3, status: 'Ditolak', equipment: 'John Deere 5075E Tractor', date: '1 Maret 2026' },
    { id: 4, status: 'Disetujui', equipment: 'John Deere 5075E Tractor', date: '28 Februari 2026' },
  ]);

  const handleStatusChange = (id, newStatus) => {
  setRentals(prev => prev.map(item => {
    if (item.id === id && newStatus === 'Disetujui') {
      const existingDeliveries = JSON.parse(localStorage.getItem('tandoor_deliveries') || '[]');

      if (existingDeliveries.find(d => d.requestId === item.id)) return { ...item, status: newStatus };

      const lastIdNum = existingDeliveries.length > 0 
        ? parseInt(existingDeliveries[existingDeliveries.length - 1].id.split('-')[1]) 
        : 0;

      const nextId = `SHP-${String(lastIdNum + 1).padStart(3, '0')}`;

      const newDelivery = {
        id: nextId,
        requestId: item.id,
        supir: "Belum dipilih",
        tanggal: new Date().toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' }),
        alamat: item.alamat || 'Alamat Lahan User',
        penerima: item.customer,
        barang: item.equipment,
        status: "Pilih Driver"
      };

      const updatedList = [...existingDeliveries, newDelivery];
      localStorage.setItem('tandoor_deliveries', JSON.stringify(updatedList));
    }
    return item.id === id ? { ...item, status: newStatus } : item;
  }));
};
  return (
    <div className="admin-wrapper">
      <nav className="navbar">
  <div className="nav-container">
    <div className="brand-logo">tandoor</div>
    <div className="user-nav-wrapper"> {/* Wrapper baru agar rapi */}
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

        <section className="stats-container">
          <div className="stat-card">
            <div className="stat-info"><span>Total Penyewaan</span><h2>20</h2></div>
            <img src={packageImg} alt="Package" className="custom-icon" />
          </div>
          <div className="stat-card">
            <div className="stat-info"><span>Pengguna Aktif</span><h2>9</h2></div>
            <img src={groupImg} alt="Group" className="custom-icon" />
          </div>
          <div className="stat-card">
            <div className="stat-info">
              <span>Permintaan Tertunda</span>
              <h2>{rentals.filter(r => r.status === 'Pending').length}</h2>
            </div>
            <img src={timeImg} alt="Time" className="custom-icon" />
          </div>
          <div className="stat-card">
            <div className="stat-info"><span>Peralatan</span><h2>3</h2></div>
            <img src={deliveryImg} alt="Delivery" className="custom-icon" />
          </div>
        </section>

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

        <div className="rental-list">
          {rentals.map((item) => (
            <div key={item.id} className={`rental-item-card status-${item.status.toLowerCase()}`}>
              <div className="card-header">
                <h4 className="equipment-title">{item.equipment}</h4>
                <span className={`status-badge badge-${item.status.toLowerCase()}`}>{item.status}</span>
              </div>

              <div className="card-info-grid">
                <div className="info-col">
                  <label>Pelanggan:</label>
                  <p className="primary-text">{item.customer || 'User Tandoor'}</p>
                  <p className="secondary-text">{item.email || 'user@email.com'}</p>
                </div>
                <div className="info-col">
                  <label>Lahan Pertanian:</label>
                  <p className="primary-text">{item.farm || 'Green Valley Farm'}</p>
                </div>
                <div className="info-col">
                  <label>Diajukan:</label>
                  <p className="primary-text">{item.date}</p>
                </div>
                <div className="info-col">
                  <label>Total Biaya:</label>
                  <p className="primary-text price-text">{item.total || 'Rp 0'}</p>
                </div>
                <div className="info-col">
                  <label>Bukti Pembayaran:</label>
                  <div className="file-attachment">
                    <img src={paymentImg} alt="icon" className="file-icon-green" />
                    <span className="file-link-text">receipt_{item.id}.pdf</span>
                  </div>
                </div>
              </div>

              {item.status === 'Pending' && (
                <div className="card-footer-action">
                  <button className="btn-approve-outline" onClick={() => handleStatusChange(item.id, 'Disetujui')}>
                    Setujui Permintaan
                  </button>
                  <button className="btn-reject-outline" onClick={() => handleStatusChange(item.id, 'Ditolak')}>
                    Tolak
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <footer className="footer-spacer"></footer>
    </div>
  );
};

export default AdminDashboard;