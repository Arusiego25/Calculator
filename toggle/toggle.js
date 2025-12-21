toggleBtn.addEventListener("click", function () {
  document.body.classList.toggle("night");

  if (document.body.classList.contains("night")) {
     toggleBtn.innerText = "Day Mode";
     } else {
        toggleBtn.innerText = "Night Mode";
     }
})

