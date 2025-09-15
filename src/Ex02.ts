
type Callback = () => void;


function delayedCallback(callback: Callback, delay: number): void {
  setTimeout(callback, delay);
}


const sayHello: Callback = () => {
  console.log("Xin chào sau delay!");
  alert("Xin chào sau delay!");
};


delayedCallback(sayHello, 2000); 
