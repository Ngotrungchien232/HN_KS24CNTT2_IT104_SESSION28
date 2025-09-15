type Callback = () => void;

function task1(next: Callback): void {
  setTimeout(() => {
    console.log("Task 1 được thực thi");
    document.body.innerHTML += "<p>Task 1 được thực thi</p>";
    next();
  }, 1000);
}

function task2(next: Callback): void {
  setTimeout(() => {
    console.log("Task 2 được thực thi");
    document.body.innerHTML += "<p>Task 2 được thực thi</p>";
    next();
  }, 1500);
}

function task3(): void {
  setTimeout(() => {
    console.log("Task 3 được thực thi Hoàn thành");
    document.body.innerHTML += "<p>task 3 đã hoàn thành </p>";
  }, 2000);
}

task1(() => {
  task2(() => {
    task3();
  });
});
