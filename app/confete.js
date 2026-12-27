"use client";

import { useSyncExternalStore } from "react";
import Confetti from "react-confetti";

// O tamanho é lido uma vez, sem acompanhar redimensionamento.
const subscribe = () => () => {};
const getWidth = () => window.innerWidth;
const getHeight = () => window.innerHeight;
// O servidor não sabe o tamanho da janela.
const getServerSize = () => 0;

export default function Confete() {
  const width = useSyncExternalStore(subscribe, getWidth, getServerSize);
  const height = useSyncExternalStore(subscribe, getHeight, getServerSize);

  if (!width) return null;

  return (
    <Confetti
      width={width}
      height={height}
      recycle={false}
      numberOfPieces={400}
      style={{ position: "fixed" }}
    />
  );
}
