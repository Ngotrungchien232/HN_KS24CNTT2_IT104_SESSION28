type Callback<T> = (val1: T, val2: T) => boolean

function myFilter<T>(arr: T[], value: T, callback: Callback<T>): T[] {
  const res: T[] = []
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i]!, value)) {
      res.push(arr[i]!)
    }
  }
  return res
}

function callback(a: number, b: number): boolean {
  return a === b
}

const numbers: number[] = [1, 2, 2, 3, 4, 5, 6]

console.log(myFilter(numbers, 2, callback))   
console.log(myFilter(numbers, 10, callback))  
