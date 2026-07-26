import { describe, expect, it, vi } from "vitest";

import { concatIterables } from "../src/index.js";

describe("concatIterables", () => {
  it("concatenates in order", () => {
    expect([...concatIterables([1, 2], new Set([3, 4]))]).toEqual([1, 2, 3, 4]);
  });
  it("is lazy", () => {
    const effect = vi.fn<() => void>();
    function* source() {
      effect();
      yield 1;
    }
    const result = concatIterables(source());
    expect(effect).not.toHaveBeenCalled();
    expect(result.next().value).toBe(1);
    expect(effect).toHaveBeenCalledOnce();
  });
});
