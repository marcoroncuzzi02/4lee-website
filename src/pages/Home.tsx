import Hero from "../components/Hero/Hero";
import SectionBackground from "../components/SectionBackground/SectionBackground";
import FeaturedImageBlock from "../components/FeaturedImageBlock/FeaturedImageBlock";
import bgDjBooth from "../assets/images/bg-dj-booth.jpg";
import featureCrowdSign from "../assets/images/feature-crowd-sign.jpg";

export default function Home() {
  return (
    <main>
      <Hero />

      <SectionBackground
        image={bgDjBooth}
        overlay="gradient"
        overlayOpacity={0.75}
        className="min-vh-100 d-flex align-items-center py-5"
      >
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <h2 className="mb-3">L'energia 4LEE</h2>
              <p className="lead">
                Notti che non si raccontano, si vivono. Dal dancefloor alla
                console, ogni evento 4LEE è un'esplosione di luce, musica e
                persone.
              </p>
            </div>
            <div className="col-lg-6 d-flex justify-content-lg-end">
              <FeaturedImageBlock
                image={featureCrowdSign}
                alt="Folla sotto l'insegna 4LEE"
                position="right"
                width="320px"
              />
            </div>
          </div>
        </div>
      </SectionBackground>
    </main>
  );
}
