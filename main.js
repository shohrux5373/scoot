let mbButton = document.querySelector(".header__mb-button-box");
let openBurger = document.querySelector(".header__mb-open-burger-button");
let closeBurger = document.querySelector(".header__mb-close-burger-button");
let mbDiv = document.querySelector(".header__mb-div");
let accordionBoxes = document.querySelectorAll(".faq__accaradion-top-box");
let accordionIcons = document.querySelectorAll(".faq__accaradion-icons");
let accordionTexts = document.querySelectorAll(".faq__accaradion-texst");
mbButton.addEventListener("click", (e) => {
  e.preventDefault();
  mbDiv.classList.toggle("active");
  if (mbDiv.classList.contains("active")) {
    openBurger.style.display = "none";
    closeBurger.style.display = "block";
  } else {
    openBurger.style.display = "block";
    closeBurger.style.display = "none";
  }
});

accordionBoxes.forEach((element, index) => {
  let accordionBox = accordionBoxes[index]
  let accordionIcon = accordionIcons[index]
  let accordionText = accordionTexts[index]
  element.addEventListener('click', () => {
    console.log('clicked');

    accordionBox.classList.toggle('dropdown')
    accordionIcon.classList.toggle('dropdown')
    accordionText.classList.toggle('dropdown')
  })
});