import { expect, test } from "vitest";

test("GET / retorna 200 e mostra 'Em Construção'", async () => {
  const response = await fetch("http://localhost:3000");
  expect(response.status).toBe(200);

  const body = await response.text();
  expect(body).toContain("Em Construção");
});
