import React from 'react'
import './Home.css'

function Home() {
  return (
    <div>
        <div className="app">
      <header className="header">
        <h1 className="logo">MyBrand</h1>
        
      </header>

      <section className="hero">
        <div className="hero-text">
          <h2>Biz bilan zamonaviy <span>web dizayn</span></h2>
          <p>Biz biznesingiz uchun chiroyli va tezkor web saytlar yaratamiz.</p>
          <div className="buttons">
            <button className="primary">Boshlash</button>
            <button className="secondary">Batafsil</button>
          </div>
        </div>
        <div className="hero-box"></div>
      </section>

      <section className="features">
        <div className="card">
          <h3>Tezkor</h3>
          <p>Yuqori tezlik va optimal ishlash.</p>
        </div>
        <div className="card">
          <h3>Moslashuvchan</h3>
          <p>Barcha qurilmalarga mos dizayn.</p>
        </div>
        <div className="card">
          <h3>Zamonaviy</h3>
          <p>Trenddagi UI/UX.</p>
        </div>
      </section>

      <footer className="footer">© 2025 MyBrand</footer>
    </div>
    </div>
  )
}

export default Home