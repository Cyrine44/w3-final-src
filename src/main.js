import './style.css'
import "./contact.js"
import "./galerie.js"
import "./audio.js"
import { gsapAnimations } from "./gsap.js"

gsapAnimations()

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