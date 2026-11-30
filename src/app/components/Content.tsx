// src/app/components/Content.tsx
import "./Content.css";
import HeroInfo from "./HeroInfo";
import heroesList from "@/shared/heroes";

export default function Content() {
  return (
    <main className="content">
      <h2 className="content-title">Top-3 Herois</h2>
      <section className="cards">
        <HeroInfo
          imagem="https://upload.wikimedia.org/wikipedia/en/3/35/Supermanflying.png"
          nome="Super-Homem"
        />
        <HeroInfo
          imagem="https://upload.wikimedia.org/wikipedia/commons/6/60/Batman_in_Justice_League_TV_series.png"
          nome="Batman"
        />
        <HeroInfo
          imagem="https://upload.wikimedia.org/wikipedia/pt/5/59/Iron_Man_%282020%29.png"
          nome="Homem de Ferro"
        />
      </section>
    </main>
  );
}
