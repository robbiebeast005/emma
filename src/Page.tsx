import "./Page.css";
import { useNavigate } from "react-router-dom";

export default function AnniversaryPage() {
  const navigate = useNavigate();


  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />

        <div className="hero-content">
          <h1>7.5 Jaar Samen 💖</h1>
          <p>
            Hier is een website van een paar leuke herrineringen over ons in de afgelopen 7.5 jaar.
          </p>
        </div>
      </section>

      {/* Memories */}
      <section className="section">
        <h2>Swap gap</h2>
        <p>Helaas moeten we bij het begin beginnen en dan is het eerste waar ik aan moet denken de swag gap</p>
        <img className="swaggap" src={`${import.meta.env.BASE_URL}Swag1.jpg`} alt="" />
        <p>Dit is iets wat vanaf jonge leeftijd begonnen is</p>
        <img className="swaggap" src={`${import.meta.env.BASE_URL}Swag2.jpg`} alt="" />
        <p>Zoals je kan zien had jij vroeger al hele enge drip, maar gelukkig heb je mij gered van swagloos zijn</p>
        <img className="swaggap" src={`${import.meta.env.BASE_URL}Swag3.jpg`} alt="" />

      </section>

      {/* Video */}
      <section className="video-section">
        <h2>Onze Vakanties ❤️</h2>

        <p>Verloving vakantie</p>
        <div className="video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/krP9bDeC3_A"
            title="Dreamcation 1"
            allowFullScreen
          />
        </div>

        <p>Parijs</p>
        <div className="video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/5SbqG3qpZI4"
            title="Dreamcation 2"
            allowFullScreen
          />
        </div>
      </section>

      {/* Mini Games */}
      <section className="section">
        <h2>Mini Games 🎮</h2>

        <div className="grid">
          <div className="card">
            <div className="emoji">💘</div>
            <h3>Love Quiz</h3>
            <p>Maak een quiz met vragen over jullie relatie.</p>
            <button className="btn-primary" onClick={() => navigate("/quiz")}>
              Start Quiz
            </button>
          </div>
        </div>
      </section>

      {/* Love Letter */}
      <section className="love-letter">
        <h2>Voor Jou 💌</h2>
        <p>
          Emma, ik ben zo blij dat ik de afgelopen jaren met jou heb mogen delen. Ik zou elke dag va nde week opnieuw voor jouw kiezen.
          Alle kleine dingen die je voor mij doet gaan mij niet voorbij en maken je echt zo een geweldige vriendin.
          Ik ben blij dat we samen gaan trouwen dit jaar :D
        </p>
        <div className="hearts">❤️ ❤️ ❤️</div>
      </section>

      {/* Footer */}
      <footer>Gemaakt met liefde ✨</footer>
    </div>
  );
}