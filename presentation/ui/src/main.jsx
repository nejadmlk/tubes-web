// Mengimpor komponen StrictMode dari pustaka React
import { StrictMode } from 'react';
// Mengimpor fungsi createRoot untuk merender aplikasi ke DOM
import { createRoot } from 'react-dom/client';
// Mengimpor komponen utama App
import App from './App.jsx';

// Membuat root React pada elemen #root dan merender aplikasi
createRoot(document.getElementById('root')).render(
  // Membungkus aplikasi dengan StrictMode untuk deteksi potensi masalah
  <StrictMode>
    {/* Merender komponen root utama App */}
    <App />
  {/* Menutup pembungkus StrictMode */}
  </StrictMode>
// Menutup pemanggilan fungsi render
);