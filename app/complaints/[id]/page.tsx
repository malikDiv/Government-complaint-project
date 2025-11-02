// app/complaints/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function EditComplaintPage() {
  const params = useParams();
  const complaintId = params.id;

  const [complaint, setComplaint] = useState({
    id: complaintId,
    type: '',
    title: '',
    description: '',
    attachments: [] as File[],
  });

  useEffect(() => {
    // في التطبيق الحقيقي، ستجلب البيانات من API
    setComplaint({
      id: complaintId,
      type: 'كهرباء',
      title: 'عنوان الشكوى',
      description: 'مضمون الشكوى هنا...',
      attachments: [],
    });
  }, [complaintId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setComplaint(prev => ({ ...prev, attachments: Array.from(e.target.files || []) }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`تم تحديث الشكوى رقم ${complaintId}`);
  };

  return (
    <div className="form-container">
      <h1>تعديل الشكوى</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>نوع الشكوى</label>
          <select
            value={complaint.type}
            onChange={(e) => setComplaint(prev => ({ ...prev, type: e.target.value }))}
            required
          >
            <option value="">اختر نوع الشكوى</option>
            <option value="كهرباء">كهرباء</option>
            <option value="ماء">ماء</option>
            <option value="هاتف">هاتف أرضي</option>
          </select>
        </div>

        <div className="form-group">
          <label>عنوان الشكوى</label>
          <input
            type="text"
            value={complaint.title}
            onChange={(e) => setComplaint(prev => ({ ...prev, title: e.target.value }))}
            placeholder="عنوان الشكوى"
            required
          />
        </div>

        <div className="form-group">
          <label>مضمون الشكوى</label>
          <textarea
            value={complaint.description}
            onChange={(e) => setComplaint(prev => ({ ...prev, description: e.target.value }))}
            placeholder="مضمون الشكوى"
            rows={5}
            required
          />
        </div>

        <div className="form-group">
          <label>أرفق صورة أو مستند</label>
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="file-input"
          />
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">ارسال</button>
          <button type="button" className="btn btn-secondary" onClick={() => window.history.back()}>
            الغاء
          </button>
        </div>
      </form>

      <button
        onClick={() => confirm('هل أنت متأكد من حذف هذه الشكوى؟') && alert('تم الحذف')}
        className="delete-btn mt-4 w-full"
      >
        حذف
      </button>
    </div>
  );
}