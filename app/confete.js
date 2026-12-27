"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Confete() {
  const [size, setSize] = useState(null);

  // Só no navegador: o servidor não sabe o tamanho da janela.
  useEffect(() => {
    setSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  if (!size) return null;

  return (
    <Confetti
      {...size}
      recycle={false}
      numberOfPieces={400}
      style={{ position: "fixed" }}
    />
  );
}
