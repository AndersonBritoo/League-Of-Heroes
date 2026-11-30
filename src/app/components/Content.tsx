// src/app/components/Content.tsx
import { useState } from "react";
import "./Content.css";
import HeroInfo from "./HeroInfo";
import heroesList from "@/shared/heroes";

export default function Content() {
  const [listOfHeroes, setListOfHeroes] = useState(heroesList);

  return (
    <main className="content">
      <h2 className="content-title">Top-3 Herois</h2>
      <div className="cards">
        {listOfHeroes.map((hero) => (
            <HeroInfo 
              key={hero.id} 
              nome={HeroInfo.name} 
              imagem={hero.image}
            />
        ))}
      </div>
    </main>
  );
}
