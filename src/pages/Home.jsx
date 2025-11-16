import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="max-w-4xl mx-auto">
      <section className="bg-gradient-to-r from-blue-100 to-blue-200 p-8 rounded-lg mb-6">
        <h1 className="text-3xl font-bold mb-2">EV Charger</h1>
        <p className="mb-4">ค้นหาและจองสถานีชาร์จใกล้คุณ</p>
        <Link to="/map" className="inline-block bg-blue-600 text-white px-4 py-2 rounded">ดูจุดชาร์จ</Link>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded">ปลอดภัย & น่าเชื่อถือ</div>
        <div className="p-4 border rounded">รองรับการชาร์จหลายประเภท</div>
        <div className="p-4 border rounded">ใช้งานง่าย</div>
      </section>
    </div>
  )
}
