import './style.css'
import './gsap'
import "./contact.js"

const interrupteur = document.querySelector(".theme-controller")

if (interrupteur) {
  if (localStorage.getItem("theme") === "autumn") {
    interrupteur.checked = true
  }

  interrupteur.addEventListener("change", () => {
    if (interrupteur.checked) {
      localStorage.setItem("theme", "autumn")
    } else {
      localStorage.setItem("theme", "default")
    }
  })
}