
type Callback = (result: number) => void;


function calculate(a: number, b: number, callback: Callback): void {
  const sum = a + b;
  callback(sum);
}


const printResult: Callback = (result: number) => {
  console.log(`Kết quả: ${result}`);
  alert(`Kết quả: ${result}`);
};


calculate(5, 7, printResult);
