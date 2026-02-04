import React from 'react';
import { Home, Search } from 'lucide-react';

const Navbar = () => {
    return (
        <nav style={{
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            position: 'sticky',
            top: 0,
            zIndex: 50,
            borderBottom: '1px solid rgba(0,0,0,0.05)'
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 'bold', fontSize: '1.5rem', color: 'var(--color-primary)' }}>
                    <Home size={28} />
                    <span>HouseHunt</span>
                </div>

                <div style={{ display: 'flex', gap: '2rem', fontWeight: '500' }}>
                    <a href="#" style={{ color: 'var(--color-primary)' }}>Buy</a>
                    <a href="#" style={{ color: 'var(--color-text-muted)' }}>Rent</a>
                    <a href="#" style={{ color: 'var(--color-text-muted)' }}>Sell</a>
                    <a href="#" style={{ color: 'var(--color-text-muted)' }}>Agents</a>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn" style={{ color: 'var(--color-primary)' }}>Log In</button>
                    <button className="btn btn-primary">Sign Up</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
