
type Callback = (num: number) => void;


function processArray(arr: number[], callback: Callback): void {
  arr.forEach((num, index) => {
    setTimeout(() => callback(num), (index + 1) * 1000);
  });
}


const printElement: Callback = (num) => {
  console.log(`Phần tử thứ: ${num}`);
  document.body.innerHTML += `<p>Phần tử thứ: ${num}</p>`;
};


processArray([1, 2, 3, 4, 5], printElement);
