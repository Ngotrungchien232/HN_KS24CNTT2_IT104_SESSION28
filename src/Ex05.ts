type Callback = (result: boolean) => void;

function checkCondition(condition: boolean, callback: Callback): void {
  setTimeout(() => {
    callback(condition);
  }, 1000);
}

const display: Callback = (result) => {
  console.log(`Điều kiện trả về: ${result}`);
  document.body.innerHTML += `<p>Điều kiện trả về: ${result}</p>`;
};

checkCondition(true, display);
checkCondition(false, display);
