import React from 'react'
import "./Contact.css"

function Contact() {
  return (
    <div>
         <div className="contact">
      <section className="contact-hero">
        <h2>Biz bilan bog‘laning</h2>
        <p>Savollaringiz bormi? Quyidagi forma orqali bizga yozing.</p>
      </section>

      <section className="contact-content">
        <form className="contact-form">
          <input type="text" placeholder="Ismingiz" />
          <input type="email" placeholder="Email manzilingiz" />
          <input type="text" placeholder="Mavzu" />
          <textarea placeholder="Xabaringiz"></textarea>
          <button type="submit">Yuborish</button>
        </form>

        <div className="contact-info">
          <h3>Aloqa ma’lumotlari</h3>
          <p>📍 Toshkent, O‘zbekiston</p>
          <p>📞 +998 90 123 45 67</p>
          <p>✉️ info@mybrand.uz</p>
        </div>
      </section>
    </div>
    </div>
  )
}

export default Contact