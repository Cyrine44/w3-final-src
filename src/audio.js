import musique from "./assets/audios/game_song.wav"

const bouton = document.querySelector("#bouton-son")

if (bouton) {
  const ambiance = new Audio(musique)
  ambiance.loop = true
  ambiance.volume = 0.4

  bouton.addEventListener("click", () => {
    if (ambiance.paused) {
      ambiance.play()
    } else {
      ambiance.pause()
    }
  })
}