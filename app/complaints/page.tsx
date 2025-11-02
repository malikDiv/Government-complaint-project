// app/complaints/page.tsx
'use client';

import { useState } from 'react';

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState([
    { id: 1, title: 'عنوان الشكوى', status: 'تمت', date: '2025/10/22 - 11:32 ص', colorClass: 'card-solved' },
    { id: 2, title: 'عنوان الشكوى', status: 'قيد المراجعة', date: '2025/10/22 - 11:32 ص', colorClass: 'card-pending' },
    { id: 3, title: 'عنوان الشكوى', status: 'غير مُستوفى', date: '2025/10/22 - 11:32 ص', colorClass: 'card-rejected' },
    { id: 4, title: 'عنوان الشكوى', status: 'مغلقة', date: '2025/10/22 - 11:32 ص', colorClass: 'card-processing' },
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">سجل الشكاوي التي قمت بها :</h1>

      <div className="space-y-3">
        {complaints.map((comp) => (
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