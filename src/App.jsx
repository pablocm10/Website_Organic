import './App.css';
//import imgPrincipal from './assets/hero-bg.jpg'; // Una foto bonita de naturaleza o granja

function App() {
  return (
    <div className="landing">
{/* SECCIÓN HERO */}
<section 
  className="hero" 
  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80')` }}
> 
  <div className="hero-text-box fade-in">
    <h1>Punto Orgánico🌿</h1>
    <p className="parrafo-separado">
      Descubre el poder de lo orgánico, directo de la tierra a tu hogar.
    </p>
  </div>
  
  <a href="#contacto" className="btn-cta fade-in-delayed">
    Únete a la comunidad
  </a>
</section>

      {/* SECCIÓN VALORES */}
<section id="valores" className="values-section">
  <div className="container">
    <h2 className="section-title">Nuestra Esencia</h2>
    <p className="section-subtitle">Lo que nos diferencia del resto</p>
    
    <div className="features-grid">
      <div className="feature-card">
        <div className="icon-wrapper">🌿</div>
        <h3>100% Orgánico</h3>
        <p>Cultivamos sin pesticidas ni químicos sintéticos, respetando los ciclos naturales de la tierra.</p>
      </div>

      <div className="feature-card">
        <div className="icon-wrapper">🚜</div>
        <h3>Apoyo Local</h3>
        <p>Directo de agricultores sinaloenses, reduciendo la huella de carbono y fortaleciendo nuestra economía.</p>
      </div>

      <div className="feature-card">
        <div className="icon-wrapper">♻️</div>
        <h3>Eco-Friendly</h3>
        <p>Desde el riego hasta el empaque, cada paso está diseñado para proteger nuestro medio ambiente.</p>
      </div>
    </div>
  </div>
</section>

      {/* SECCIÓN CONTACTO */}
<section id="contacto" className="newsletter-section">
  <div className="newsletter-content">
    <h2>Mantente Saludable</h2>
    <p>Suscríbete para recibir tips de nutrición y ofertas exclusivas.</p>
    
    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
      <div className="input-group">
        <input 
          type="email" 
          placeholder="Tu mejor correo electrónico..." 
          required 
        />
        <button type="submit" className="btn-subscribe">
          Suscribirme
        </button>
      </div>
    </form>
  </div>
</section>
    </div>
  );
}

export default App;