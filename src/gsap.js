import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function gsapAnimations() {

    if (document.querySelector(".hero")) {
        gsap.timeline()
            .from(".hero h1", { opacity: 0, y: -50, duration: 1 })
            .from(".hero p", { opacity: 0, duration: 1 }, "-=0.3")
            .from(".hero .btn", { opacity: 0, scale: 0.8, duration: 0.6 })
    }
    if (document.querySelector(".card")) {
        gsap.from(".card", {
            opacity: 0,
            y: 50,
            duration: 1,
            scrollTrigger: {
                trigger: ".card",
                start: "top 80%"
            }
        })
    }

    // ScrollTrigger 2 : le widget apparaît au défilement
    if (document.querySelector("#widget")) {
        gsap.from("#widget", {
            opacity: 0,
            scale: 0.9,
            duration: 1,
            scrollTrigger: {
                trigger: "#widget",
                start: "top 80%"
            }
        })
    }

}