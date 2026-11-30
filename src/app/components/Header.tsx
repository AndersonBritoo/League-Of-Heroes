// src/app/components/Header.tsx
import "./Header.css";

type HeaderProps = {
  my_name: string;
  project_name: string;
};

export default function Header(props: HeaderProps) {
  return (
    <header className="header">
      <img className="header-logo" src="https://i.etsystatic.com/29790149/r/il/a442eb/3258303257/il_570xN.3258303257_1835.jpg" alt="Logótipo" />
      <div className="header-text">
        <h1>{props.project_name}</h1>
        <h3>by {props.my_name}</h3>
      </div>
    </header>
  );
}