// app/complaints/new/page.tsx
'use client';

import { useState } from 'react';

export default function NewComplaintPage() {
  const [type, setType] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('تم إرسال الشكوى بنجاح');
  };

  return (
    <div className="form-container">
      <h1>إنشاء شكوى جديدة</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>نوع الشكوى</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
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
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="عنوان الشكوى"
            required
          />
        </div>

        <div className="form-group">
          <label>مضمون الشكوى</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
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
    </div>
  );
}