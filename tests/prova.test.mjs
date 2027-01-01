import { expect, test, vi } from "vitest";

const naoUsada = 1;

test("usa um mock", () => {
  const funcao = vi.fn();
  funcao();

  expect(funcao).toHaveBeenCalled();
});

test("tem um expect que nunca é executado", () => {
  [].forEach((item) => expect(item).toBe(true));
});
