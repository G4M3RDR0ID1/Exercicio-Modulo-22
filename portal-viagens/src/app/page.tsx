import Link from "next/link";

export default function HomePage() {
  return (
    <div className="home">

      <section className="hero">
        <img src="/banner.jpg" alt="Viagens pelo mundo" className="hero-image" />
      </section>

      <section className="welcome">
        <h2>Bem-vindo ao Portal de Viagens</h2>
        <p>O melhor site de viagens da America Latina.</p>
        <Link href="/destinos" className="btn">Ver destinos</Link>
      </section>


      <section className="comments">
        <div className="comment-card">
          <p>“Paris foi uma experiência inesquecível!”</p>
          <span>– Ana</span>
        </div>
        <div className="comment-card">
          <p>“Rio de Janeiro tem uma energia única.”</p>
          <span>– João</span>
        </div>
        <div className="comment-card">
          <p>“Tóquio é tecnologia e tradição lado a lado.”</p>
          <span>– Carla</span>
        </div>
        <div className="comment-card">
          <p>“Nova York é realmente a cidade que nunca dorme.”</p>
          <span>– Pedro</span>
        </div>
      </section>
    </div>
  );
}
