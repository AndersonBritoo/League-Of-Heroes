// src/app/page.tsx
"use client";

import { useState } from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Footer from "./components/Footer";
import heroesList from "../shared/heroes";

export default function Home() {
  const [data] = useState({
    my_name: "Andérson Brito",
    project_name: "League of Heroes",
  });

  return (
    <div className="page">
      <Header my_name={data.my_name} project_name={data.project_name} />
      <Content />
      <Footer my_name={data.my_name} project_name={data.project_name} />
    </div>
  );
}

console.log(heroesList);