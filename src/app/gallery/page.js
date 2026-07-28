"use client";
import React from 'react';

export default function Gallery() {
  const images = ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp"];

  return (
    <div style={{ padding: '50px', background: 'black', color: 'white' }}>
      <h1>Maison Blanche Gallery - Find the filename!</h1>
      <p>Scroll down to find the exact image you shared, and tell me its name!</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {images.map(img => (
          <div key={img} style={{ border: '1px solid #333', padding: '10px', textAlign: 'center' }}>
            <img src={`/images/maison-blanche/${img}`} alt={img} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <p style={{ marginTop: '10px', fontSize: '18px', fontWeight: 'bold' }}>{img}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
