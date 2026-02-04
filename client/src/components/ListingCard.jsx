import React from 'react';
import { MapPin, Bed, Bath, Maximize } from 'lucide-react';

const ListingCard = ({ listing }) => {
    return (
        <div className="card">
            <div style={{ position: 'relative', height: '240px' }}>
                <img
                    src={listing.imageUrl || "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?auto=format&fit=crop&w=1000&q=80"}
                    alt={listing.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: listing.available ? '#22c55e' : '#ef4444',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '2rem',
                    fontSize: '0.75rem',
                    fontWeight: '600'
                }}>
                    {listing.available ? 'AVAILABLE' : 'SOLD'}
                </div>
            </div>

            <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>KSh {listing.price.toLocaleString()}</h3>
                </div>

                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>{listing.title}</h4>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                    <MapPin size={16} />
                    {listing.location}, {listing.region}
                </div>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderTop: '1px solid #e2e8f0',
                    paddingTop: '1rem',
                    color: 'var(--color-text-muted)',
                    fontSize: '0.9rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Bed size={18} /> <span>{listing.bedrooms || 0} Beds</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Bath size={18} /> <span>{listing.bathrooms || 0} Baths</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Maximize size={18} /> <span>{listing.sqft ? listing.sqft.toLocaleString() : '-'} sqft</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListingCard;
