const navbar = document.querySelector(".navbar-main");
console.log(navbar);

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
    //   navbar.style.transition = "";
  } else {
    navbar.classList.remove("scrolled");
    navbar.style.transition = "all 0.5s ease";
  }
});
