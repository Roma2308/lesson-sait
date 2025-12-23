document.addEventListener("DOMContentLoaded", function () {
  const button = document.querySelector("button")

  if (button) {
    button.addEventListener("click", function () {
      window.location.href = "home.html"
    })
  } else {
    console.error("Кнопка не найдена!")
  }
})
