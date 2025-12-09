/**
 *  @File    :   vector.test.ts
 *  @Time    :   2025/12/09 17:23:26
 *  @Author  :   Alejandro Marrero (amarrerd@ull.edu.es)
 *  @Version :   1.0
 *  @Contact :   amarrerd@ull.edu.es
 *  @License :   (C)Copyright 2025, Alejandro Marrero
 *  @Desc    :   None
 **/

import { expect, test, describe } from "bun:test";
import { Vector, LengthMismatch } from "../src/vector";

describe("Creation", () => {
  test("Vector([1,2,3]) to be |3|", () => {
    const a = new Vector([1, 2, 3]);
    expect(a._dim).toBe(3);
  });
  test("Vector([5, 6, 7, 8]) to be |4|", () => {
    const c = new Vector([5, 6, 7, 8]);
    expect(c._dim).toBe(4);
  });
});

describe("toString", () => {
  test("Vector([1,2,3]) to be (1,2,3)", () => {
    const a = new Vector([1, 2, 3]);
    expect(a.toString()).toBe("(1,2,3)");
  });
  test("Vector([5, 6, 7, 8]) to be (5,6,7,8)", () => {
    const c = new Vector([5, 6, 7, 8]);
    expect(c.toString()).toBe("(5,6,7,8)");
  });
});

describe("Arithmetic", () => {
  test("Vector([1,2,3]) +  Vector([3, 4, 5]) === Vector([4, 6, 8])", () => {
    const a = new Vector([1, 2, 3]);
    const b = new Vector([3, 4, 5]);
    const c = a.add(b);

    expect(c).toEqual(new Vector([4, 6, 8]));
  });

  test("Vector([1,2,3]) - Vector([3, 4, 5]) === Vector([-2, -2, -2])", () => {
    const a = new Vector([1, 2, 3]);
    const b = new Vector([3, 4, 5]);
    const c = a.subtract(b);

    expect(c).toEqual(new Vector([-2, -2, -2]));
  });

  test("Vector([1,2,3]) * Vector([3, 4, 5]) === 26", () => {
    const a = new Vector([1, 2, 3]);
    const b = new Vector([3, 4, 5]);
    const c = a.dot(b);

    expect(c).toEqual(26);
  });

  test("Vector([1,2,3]) + Vector([5, 6, 7, 8]) to throw an Error", () => {
    const a = new Vector([1, 2, 3]);
    const b = new Vector([5, 6, 7, 8]);
    expect(() => a.add(b)).toThrow(LengthMismatch);
  });

  test("Vector([1,2,3]) - Vector([5, 6, 7, 8]) to throw an Error", () => {
    const a = new Vector([1, 2, 3]);
    const b = new Vector([5, 6, 7, 8]);
    expect(() => a.subtract(b)).toThrow(LengthMismatch);
  });

  test("Vector([1,2,3]) * Vector([5, 6, 7, 8]) to throw an Error", () => {
    const a = new Vector([1, 2, 3]);
    const b = new Vector([5, 6, 7, 8]);
    expect(() => a.dot(b)).toThrow(LengthMismatch);
  });

  test("Vector([1,2,3]).norm() to be sqrt(14) ", () => {
    const a = new Vector([1, 2, 3]);
    const c = a.norm();

    expect(c).toEqual(Math.sqrt(14));
  });
});

describe("equals", () => {
  test("Vector([1,2,3]) not to be equal to Vector([4, 6, 8])", () => {
    const a = new Vector([1, 2, 3]);
    const b = new Vector([4, 6, 8]);
    const r = a.equals(b);
    expect(r).not.toBeTrue();
  });
  test("Vector([1,2,3]) to be equal to Vector([1,2,3])", () => {
    const a = new Vector([1, 2, 3]);
    const b = new Vector([1, 2, 3]);
    const r = a.equals(b);
    expect(r).toBeTrue();
  });
});
