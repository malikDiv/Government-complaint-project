// app/page.tsx
'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [complaints, setComplaints] = useState([
    { id: 1, title: 'عنوان الشكوى', status: 'تمت', date: '2025/10/22 - 11:32 ص', colorClass: 'card-solved' },
    { id: 2, title: 'عنوان الشكوى', status: 'قيد المراجعة', date: '2025/10/22 - 11:32 ص', colorClass: 'card-pending' },
    { id: 3, title: 'عنوان الشكوى', status: 'غير مُستوفى', date: '2025/10/22 - 11:32 ص', colorClass: 'card-rejected' },
    { id: 4, title: 'عنوان الشكوى', status: 'مغلقة', date: '2025/10/22 - 11:32 ص', colorClass: 'card-processing' },
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">مرحبا يا سامي</h1>

      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-4">آخر شكوى تمت إضافتها :</h2>
        {complaints.slice(0, 1).map((comp) => (
          <div key={comp.id} className={`complaint-card ${comp.colorClass}`}>
            <div>
              <div className="card-header">{comp.title}</div>
              <div className="card-date">{comp.date}</div>
            </div>
            <button className="expand-btn">▼</button>
          </div>
        ))}
      </div>
    </div>
  );
}