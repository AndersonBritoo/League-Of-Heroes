// src/app/components/Footer.tsx
import "./Footer.css";

type FooterProps = {
  my_name: string;
  project_name: string;
};

export default function Footer(props: FooterProps) {
  return (
    <footer className="footer">
      <p>{props.project_name} - Copyright © 2025 by {props.my_name}.</p>
    </footer>
  );
}