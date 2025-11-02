// app/login/page.tsx
'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('تم تسجيل الدخول');
  };

  return (
    <div className="form-container">
      <h1>تسجيل الدخول</h1>
      <form onSubmit={handleSubmit}>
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
          <label>كلمة المرور</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="كلمة المرور"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-full">تسجيل</button>
      </form>

      <div className="text-center mt-4">
        <p>ليس لديك حساب؟ <a href="/register" className="text-blue-600">انشأ حساب جديد</a></p>
      </div>
    </div>
  );
}