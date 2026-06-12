import { Link } from "react-router-dom";
import SectionBackground from "../SectionBackground/SectionBackground";
import bgHero from "../../assets/images/bg-hero.jpg";

export default function Hero() {
  return (
    <SectionBackground
      image={bgHero}
      overlay="dark"
      overlayOpacity={0.45}
      className="min-vh-100 d-flex align-items-center text-center"
    >
      <h1 className="brand-title mb-3">4LEE</h1>
      <p className="lead text-uppercase mb-4">Eventi, musica, nightlife</p>
      <Link to="/events" className="btn btn-primary btn-lg">
        Prossimi eventi
      </Link>
    </SectionBackground>
  );
}
