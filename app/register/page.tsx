// app/register/page.tsx
'use client';

import { useState } from 'react';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('كلمتا المرور غير متطابقتين');
      return;
    }
    alert('تم إنشاء الحساب بنجاح');
  };

  return (
    <div className="form-container">
      <h1>تسجيل حساب جديد</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>الاسم الثلاثي</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="الاسم الثلاثي"
            required
          />
        </div>

        <div className="form-group">
          <label>رقم الهاتف</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="رقم الهاتف"
            required
          />
        </div>

        <div className="form-group">
          <label>كلمة سر جديدة</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="كلمة سر جديدة"
            required
          />
        </div>

        <div className="form-group">
          <label>تأكيد كلمة السر</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="تأكيد كلمة السر"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-full">تسجيل</button>
      </form>

      <div className="text-center mt-4">
        <p>لديك حساب بالفعل؟ <a href="/login" className="text-blue-600">سجل الدخول</a></p>
      </div>
    </div>
  );
}