/**
*  @File    :   vector.ts
*  @Time    :   2025/12/09 16:44:56
*  @Author  :   Alejandro Marrero (amarrerd@ull.edu.es)
*  @Version :   1.0
*  @Contact :   amarrerd@ull.edu.es
*  @License :   (C)Copyright 2025, Alejandro Marrero
*  @Desc    :   Create a Vector object that supports addition, subtraction, dot products, and norms. So, for example:
    var a = new Vector([1, 2, 3]);
    var b = new Vector([3, 4, 5]);
    var c = new Vector([5, 6, 7, 8]);

    a.add(b);      // should return a new Vector([4, 6, 8])
    a.subtract(b); // should return a new Vector([-2, -2, -2])
    a.dot(b);      // should return 1*3 + 2*4 + 3*5 = 26
    a.norm();      // should return sqrt(1^2 + 2^2 + 3^2) = sqrt(14)
    a.add(c);      // throws an error
**/

export class LengthMismatch extends Error {
  constructor(l1: number, l2: number) {
    super(
      `The dimensions of the vectors are not compatible. Expected ${l1}. Received ${l2}.`,
    );
  }
}

export function validate(
  target: any,
  key: string,
  descriptor: PropertyDescriptor,
) {
  const method = descriptor.value;
  descriptor.value = function (this: Vector, other: Vector) {
    if (this._dim !== other._dim)
      throw new LengthMismatch(this._dim, other._dim);
    return method.bind(this)(other);
  };
}

export class Vector {
  _dim: number;

  constructor(public readonly data: number[] = []) {
    this._dim = data.length;
  }

  @validate
  add(other: Vector): Vector {
    
    let _result = this.data.map((n, i) => n + other.data[i]);
    return new Vector(_result);
  }

  @validate
  subtract(other: Vector): Vector {
    let _result = this.data.map((n, i) => n - other.data[i]);
    return new Vector(_result);
  }

  @validate
  dot(other: Vector): number {
    let _result = this.data
      .map((n, i) => n * other.data[i])
      .reduce((sum, i) => sum + i);
    return _result;
  }

  norm(): number {
    return Math.sqrt(
      this.data.map((n) => n ** 2).reduce((sum, i) => sum + i, 0),
    );
  }

  toString(): string {
    return `(${this.data.join()})`;
  }

  equals(other: Vector): boolean {
    if (other._dim !== this._dim) {
      return false;
    }
    return this.data.every((e, i) => e === other.data[i]);
  }
}
