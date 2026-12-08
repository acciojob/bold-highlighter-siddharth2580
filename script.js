function highlight() {
  // Write your code here
  const boldElements = document.querySelectorAll("strong");
  boldElements.forEach((el) => {
    el.style.color = "green";
  });
}

function return_normal() {
  // Write your code here
  const boldElements = document.querySelectorAll("strong");
  boldElements.forEach((el) => {
    el.style.color = "black";
  });
}