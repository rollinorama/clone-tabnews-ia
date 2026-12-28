import { execSync, spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as esperar } from "node:timers/promises";

// porta escolhida pelo sistema, para nunca testar um servidor que já estava no ar
async function portaLivre() {
  const servidor = createServer().listen(0);
  await once(servidor, "listening");
  const { port } = servidor.address();
  servidor.close();
  return port;
}

export default async function setup({ provide }) {
  // o Vitest define NODE_ENV=test, que o Next não aceita no build
  const env = { ...process.env, NODE_ENV: "production" };
  execSync("npm run build", { stdio: "inherit", env });

  const porta = await portaLivre();
  const url = `http://localhost:${porta}`;
  // chama o Next direto pelo Node: sem shell no meio, o kill() encerra o servidor
  const servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(porta)],
    { stdio: "inherit", env },
  );

  async function desligar() {
    if (servidor.exitCode !== null || servidor.signalCode !== null) return;
    servidor.kill();
    await once(servidor, "exit");
  }

  const limite = Date.now() + 30_000;
  while (servidor.exitCode === null && Date.now() < limite) {
    try {
      await fetch(url, { signal: AbortSignal.timeout(10_000) });
      provide("url", url);
      return desligar;
    } catch {
      await esperar(200);
    }
  }

  await desligar();
  throw new Error("O servidor não respondeu em 30 segundos");
}
