
type Callback = (num: number) => void;

function displayNumbers(callback: Callback, delay: number): void {
  let count = 1;
  setInterval(() => {
    callback(count);
    count++;
  }, delay);
}

const printNumber: Callback = (num) => {
  console.log(`Số thứ tự: ${num}`);
  document.body.innerHTML += `<p>Số thứ tự: ${num}</p>`;
};


displayNumbers(printNumber, 1000);
