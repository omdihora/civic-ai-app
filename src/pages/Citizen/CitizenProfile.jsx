import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import '../Dashboard.css';

export default function CitizenProfile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '',
    phone: user?.phone || '', address: user?.address || '',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateUser({...user, ...form});
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="dashboard-layout">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <h1 className="dashboard-greeting">Profile <span className="gradient-text">Settings</span></h1>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div style={{textAlign:'center', marginBottom:'var(--space-6)'}}>
              <div style={{width:80, height:80, borderRadius:'50%', background:'var(--gradient-primary)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem', fontWeight:800, margin:'0 auto var(--space-4)'}}>
                {user?.name?.charAt(0) || 'U'}
              </div>
              <h3>{user?.name}</h3>
              <p style={{fontSize:'var(--text-sm)', color:'var(--gray-500)', textTransform:'capitalize'}}>{user?.role}</p>
              <button className="btn btn-secondary btn-sm" style={{marginTop:'var(--space-3)'}}>📷 Change Photo</button>
            </div>
            <div style={{display:'flex', flexDirection:'column', gap:'var(--space-3)', fontSize:'var(--text-sm)'}}>
              <div style={{display:'flex', justifyContent:'space-between'}}><span style={{color:'var(--gray-500)'}}>Member since</span><span>{user?.joinDate || '2024-08-15'}</span></div>
              <div style={{display:'flex', justifyContent:'space-between'}}><span style={{color:'var(--gray-500)'}}>Total complaints</span><span>{user?.complaintsCount || 12}</span></div>
              <div style={{display:'flex', justifyContent:'space-between'}}><span style={{color:'var(--gray-500)'}}>Resolved</span><span>{user?.resolvedCount || 9}</span></div>
            </div>
          </div>

          <div className="dashboard-card">
            <h3 style={{marginBottom:'var(--space-6)'}}>Personal Information</h3>
            {saved && <div style={{padding:'var(--space-3) var(--space-4)', background:'var(--success-light)', color:'var(--success-dark)', borderRadius:'var(--radius-lg)', fontSize:'var(--text-sm)', marginBottom:'var(--space-4)'}}>✅ Profile updated successfully</div>}
            <form onSubmit={handleSave} style={{display:'flex', flexDirection:'column', gap:'var(--space-5)'}}>
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input className="input" value={form.name} onChange={e => setForm(f=>({...f, name:e.target.value}))} />
              </div>
              <div className="input-group">
                <label className="input-label">Email</label>
                <input className="input" type="email" value={form.email} onChange={e => setForm(f=>({...f, email:e.target.value}))} />
              </div>
              <div className="input-group">
                <label className="input-label">Phone</label>
                <input className="input" value={form.phone} onChange={e => setForm(f=>({...f, phone:e.target.value}))} />
              </div>
              <div className="input-group">
                <label className="input-label">Address</label>
                <textarea className="textarea" rows={3} value={form.address} onChange={e => setForm(f=>({...f, address:e.target.value}))} />
              </div>
              <button type="submit" className="btn btn-primary">Save Changes</button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
