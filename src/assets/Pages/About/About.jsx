import React from 'react'
import "./About.css"

function About() {
  return (
    <div>
        <div className="about">
      <section className="about-hero">
        <h2>Biz haqimizda</h2>
        <p>
          MyBrand — zamonaviy, tezkor va sifatli web yechimlar yaratishga
          ixtisoslashgan jamoa.
        </p>
      </section>

      <section className="about-content">
        <div className="about-text">
          <h3>Bizning maqsadimiz</h3>
          <p>
            Biz mijozlarimizga biznesini internetda rivojlantirish uchun
            ishonchli va qulay web saytlar yaratib beramiz.
          </p>

          <h3>Nega biz?</h3>
          <ul>
            <li>5+ yillik tajriba</li>
            <li>Zamonaviy dizayn va UX</li>
            <li>Toza va qo‘llab-quvvatlanadigan kod</li>
            <li>Mijoz bilan doimiy aloqa</li>
          </ul>
        </div>

        <div className="about-box"></div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h4>120+</h4>
          <p>Loyihalar</p>
        </div>
        <div className="stat-card">
          <h4>50+</h4>
          <p>Mamnun mijozlar</p>
        </div>
        <div className="stat-card">
          <h4>5 yil</h4>
          <p>Tajriba</p>
        </div>
      </section>
    </div>
    </div>
  )
}

export default About