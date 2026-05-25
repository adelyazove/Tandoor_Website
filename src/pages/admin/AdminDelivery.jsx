import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import '../../styles/AdminDelivery.css';

import packageImg from '../../assets/package.png';
import deskImg from '../../assets/Desk_alt.png';
import analysisImg from '../../assets/Line_up.png';
import delivery2Img from '../../assets/package_car (1).png';
import userImg from '../../assets/User.png';
import groupImg from '../../assets/Group_light.png';
import deliveryImg from '../../assets/package_car.png';
import timeImg from '../../assets/Time.png';
import package2Img from '../../assets/package (1).png';
import searchImg from '../../assets/Search.png';
import messageImg from '../../assets/Message.png';

const AdminDelivery = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // PERBAIKAN: Ambil data langsung dari localStorage saat pertama kali load
  const [deliveryData, setDeliveryData] = useState(() => {
    const saved = localStorage.getItem('tandoor_deliveries');
    return saved ? JSON.parse(saved) : []; 
  });

  useEffect(() => {
    const saved = localStorage.getItem('tandoor_deliveries');
    if (!saved || JSON.parse(saved).length === 0) {
      const defaultData = [
        { id: "SHP-001", supir: "Malik Subsidi", tanggal: "12 April 2026", alamat: "Jl. Aprikot, Surabaya", penerima: "Carlos Marlitos", barang: "John Deere 5075E Tractor", status: "Terkirim" },
        { id: "SHP-002", supir: "Sean Simpati", tanggal: "20 April 2026", alamat: "Jl. Aprikot, Surabaya", penerima: "Carlos Marlitos", barang: "John Deere 5075E Tractor", status: "Dalam Perjalanan" },
      ];
      localStorage.setItem('tandoor_deliveries', JSON.stringify(defaultData));
      setDeliveryData(defaultData);
    }
  }, []);

  const handleAssignDriver = (id, driverName) => {
    if (!driverName) return;
    
    const updatedData = deliveryData.map(item => {
      if (item.id === id) {
        return { ...item, supir: driverName, status: "Pending" };
      }
      return item;
    });

    setDeliveryData(updatedData);
    localStorage.setItem('tandoor_deliveries', JSON.stringify(updatedData));
  };

  return (
    <div className="admin-container">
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

      <main className="admin-content">
        <header className="page-header">
          <h1>Dashboard Admin</h1>
          <p>Kelola operasional platform dan permintaan pengguna</p>
        </header>

        <section className="stats-container">
          <div className="stat-card">
            <div className="stat-info"><span>Total Penyewaan</span><h2>20</h2></div>
            <img src={packageImg} alt="Stats" className="custom-icon" />
          </div>
          <div className="stat-card">
            <div className="stat-info"><span>Pengguna Aktif</span><h2>3</h2></div>
            <img src={groupImg} alt="Stats" className="custom-icon" />
          </div>
          <div className="stat-card">
            <div className="stat-info"><span>Permintaan Tertunda</span><h2>2</h2></div>
            <img src={timeImg} alt="Stats" className="custom-icon" />
          </div>
          <div className="stat-card">
            <div className="stat-info"><span>Peralatan</span><h2>3</h2></div>
            <img src={deliveryImg} alt="Delivery" className="custom-icon" />
          </div>
        </section>

        <div className="tab-navigation">
          <button className={`tab-btn ${location.pathname === '/admin-dashboard' ? 'active' : ''}`} onClick={() => navigate('/admin-dashboard')}> 
            Permintaan Sewa <img src={deskImg} alt="" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button className={`tab-btn ${location.pathname === '/admin-pengguna' ? 'active' : ''}`} onClick={() => navigate('/admin-pengguna')}> 
            Pengguna <img src={userImg} alt="" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button className={`tab-btn ${location.pathname === '/admin-delivery' ? 'active' : ''}`} onClick={() => navigate('/admin-delivery')}> 
            Pengiriman <img src={package2Img} alt="" style={{ width: '20px', height: '20px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button className={`tab-btn ${location.pathname === '/admin-peralatan' ? 'active' : ''}`} onClick={() => navigate('/admin-peralatan')}> 
            Peralatan <img src={delivery2Img} alt="" style={{ width: '20px', height: '20px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button className={`tab-btn ${location.pathname === '/admin-analitik' ? 'active' : ''}`} onClick={() => navigate('/admin-analitik')}> 
            Analitik <img src={analysisImg} alt="" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button className={`tab-btn ${location.pathname === '/admin-feedback' ? 'active' : ''}`} onClick={() => navigate('/admin-feedback')}> 
            Feedback <img src={messageImg} alt="" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
        </div>

        <div className="delivery-table-wrapper">
          <div className="delivery-header-row">
            <h2 className="delivery-title">Semua Pengiriman</h2>
            <div className="search-wrapper-delivery">
              <input type="text" placeholder="Telusuri pengiriman" className="search-input-delivery" />
              <img src={searchImg} alt="search" className="search-icon-delivery" />
            </div>
          </div>

          <table className="delivery-table">
            <thead>
              <tr>
                <th>ID Pengiriman</th>
                <th>Supir</th>
                <th>Tanggal Pengiriman</th>
                <th>Alamat</th>
                <th>Penerima</th>
                <th>Barang</th>
                <th className="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {deliveryData.map((item, index) => (
                <tr key={index}>
                  <td className="font-bold">{item.id}</td>
                  <td className={item.supir === "Belum dipilih" ? "text-gray" : ""}>
                    {item.supir}
                  </td>
                  <td>{item.tanggal}</td>
                  <td className="addr-cell">{item.alamat}</td>
                  <td>{item.penerima}</td>
                  <td className="item-cell">{item.barang}</td>
                  <td className="text-center">
                    {item.status === "Pilih Driver" ? (
                      <div className="dropdown-container">
                        <select 
                          className="select-driver-minimal"
                          onChange={(e) => handleAssignDriver(item.id, e.target.value)}
                        >
                          <option value="">Pilih Driver</option>
                          <option value="Martin Jabrik">Martin Jabrik</option>
                          <option value="Sean Simpati">Sean Simpati</option>
                          <option value="Juju Chalant">Juju Chalant</option>
                        </select>
                      </div>
                    ) : (
                      <span className={`badge-status ${item.status.toLowerCase().replace(/\s+/g, '-')}`}>
                        {item.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <footer className="footer-spacer"></footer>
    </div> 
  );
};

export default AdminDelivery;