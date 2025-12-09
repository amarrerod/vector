import { Vector } from "./src/vector.ts";

let a = new Vector([1, 2, 3]);
let b = new Vector([3, 4, 5]);
let c = new Vector([5, 6, 7, 8]);
console.log(a, b, c);

console.log(a.add(b));
console.log(a.subtract(b));
console.log(a.dot(b));
console.log(a.norm());
console.log(a.toString() === "(1,2,3)");
let d = new Vector([1, 2, 3]);
console.log(a.equals(d));
