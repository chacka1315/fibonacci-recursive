#!/usr/bin/env node

function fibo(n) {
  let fibo_arr = [0, 1];
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return fibo_arr;
  let i = 2;
  while (n > 2 && i < n) {
    fibo_arr[i] = fibo_arr[i - 1] + fibo_arr[i - 2];
    i++;
  }
  return fibo_arr;
}

function fiboRec(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];
  let fibo_arr = fiboRec(n - 1);
  fibo_arr.push(fibo_arr[fibo_arr.length - 2] + fibo_arr[fibo_arr.length - 1]);
  return fibo_arr;
}
// [0, 1, 1]
// [0, 1, 1, 2]
console.log(fibo(10));
console.log(fiboRec(10));
