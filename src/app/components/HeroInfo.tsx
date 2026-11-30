// src/app/components/HeroInfo.tsx
type HeroInfoProps = {
  imagem: string;
  nome: string;
};

export default function HeroInfo(props: HeroInfoProps) {
  return (
    <div className="card">
      <img src={props.imagem} alt={props.nome} />
      <p>{props.nome}</p>
    </div>
  );
}
