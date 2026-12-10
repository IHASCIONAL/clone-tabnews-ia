import { spawn } from "node:child_process";

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;

async function waitForServer(server) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) {
      throw new Error("O servidor Next.js encerrou antes de ficar pronto.");
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  throw new Error("O servidor Next.js não respondeu a tempo.");
}

export default async function setup() {
  // Executa o binário do Next direto com o node (sem npx) para que
  // server.kill() encerre o próprio servidor, sem deixar processo órfão.
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)],
    { stdio: "inherit" },
  );

  try {
    await waitForServer(server);
  } catch (error) {
    server.kill();
    throw error;
  }

  return () => {
    server.kill();
  };
}
