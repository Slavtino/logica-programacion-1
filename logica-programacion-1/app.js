let a = Number(prompt("Primer número:"));
let b = Number(prompt("Segundo número:"));
let c = Number(prompt("Tercer número:"));

const min = Math.min(a, b, c);
const max = Math.max(a, b, c);
const mid = a + b + c - min - max;
const ordmenor = [min, mid, max];
const ordmayor = [max, mid, min];
console.log(ordmenor.join(", "));
console.log(ordmayor.join(", "))