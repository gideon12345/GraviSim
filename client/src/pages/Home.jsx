import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ListingCard from '../components/ListingCard';
import { Search } from 'lucide-react';

const Home = () => {
    const [listings, setListings] = useState([]);
    const [region, setRegion] = useState('');
    const [location, setLocation] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchListings();
    }, []);

    const fetchListings = async (searchParams = {}) => {
        setLoading(true);
        try {
            const query = new URLSearchParams(searchParams).toString();
            const res = await fetch(`http://localhost:3000/api/listings?${query}`);
            const data = await res.json();
            setListings(data);
        } catch (error) {
            console.error("Failed to fetch listings", error);
            // Fallback Mock Data for Demo Purposes
            setListings([
                { id: 1, title: "Modern Apartment Component", price: 85000, region: "Nairobi", location: "Westlands", available: true, imageUrl: "/hero.png" },
                { id: 2, title: "Luxury Villa (Demo)", price: 450000, region: "Nairobi", location: "Karen", available: true },
                { id: 3, title: "Cozy Studio (Demo)", price: 35000, region: "Nairobi", location: "Kileleshwa", available: false }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchListings({ region, location });
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />

            {/* Hero Section */}
            <div style={{
                position: 'relative',
                height: '500px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'url(/hero.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    zIndex: -1
                }} />
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.7))',
                    zIndex: -1
                }} />

                <div className="container" style={{ width: '100%', textAlign: 'center', color: 'white' }}>
                    <h1 style={{ marginBottom: '1.5rem', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>Find Your Dream Home in Nairobi</h1>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', opacity: 0.9 }}>Aggregating the best listings from across the region.</p>

                    <form onSubmit={handleSearch} style={{
                        background: 'white',
                        padding: '1rem',
                        borderRadius: '1rem',
                        display: 'flex',
                        gap: '1rem',
                        maxWidth: '800px',
                        margin: '0 auto',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                    }}>
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                            <label style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.25rem' }}>Region</label>
                            <select
                                value={region}
                                onChange={(e) => setRegion(e.target.value)}
                                style={{ width: '100%', border: 'none', fontSize: '1rem', outline: 'none', fontWeight: 'bold' }}
                            >
                                <option value="">All Regions</option>
                                <option value="Nairobi">Nairobi</option>
                                <option value="Mombasa">Mombasa</option>
                            </select>
                        </div>

                        <div style={{ width: '1px', background: '#e2e8f0' }}></div>

                        <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                            <label style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.25rem' }}>Location/Estate</label>
                            <input
                                type="text"
                                placeholder="e.g. Westlands, Kilimani..."
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                style={{ width: '100%', border: 'none', fontSize: '1rem', outline: 'none', fontWeight: 'bold' }}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ padding: '0 2rem' }}>
                            <Search size={20} style={{ marginRight: '0.5rem' }} /> Search
                        </button>
                    </form>
                </div>
            </div>

            {/* Listings Section */}
            <div className="container" style={{ padding: '4rem 1.5rem', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '2rem' }}>Latest Listings</h2>
                    <div style={{ color: '#64748b' }}>
                        Found {listings.length} properties
                    </div>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>Loading listings...</div>
                ) : listings.length > 0 ? (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                        gap: '2rem'
                    }}>
                        {listings.map(listing => (
                            <ListingCard key={listing.id} listing={listing} />
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '4rem', background: '#f1f5f9', borderRadius: '1rem' }}>
                        <h3 style={{ color: '#64748b' }}>No homes found matching your criteria.</h3>
                        <p style={{ marginTop: '0.5rem', color: '#94a3b8' }}>Try adjusting your search filters.</p>
                    </div>
                )}
            </div>

            <footer style={{ background: '#1e293b', color: 'white', padding: '3rem 0', marginTop: 'auto' }}>
                <div className="container" style={{ textAlign: 'center', opacity: 0.7 }}>
                    <p>&copy; 2025 HouseHunt. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;
