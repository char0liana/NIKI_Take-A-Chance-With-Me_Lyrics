/* Get audio element */
let music = document.getElementById("music")

/* Get play button */
let btn = document.getElementById("playBtn")

/* Track playing state */
let playing = false

/* Play / pause toggle */
function toggleMusic(){

if(!playing){

music.play()
btn.innerText = "⏸ Pause"
playing = true

}else{

music.pause()
btn.innerText = "▶ Play"
playing = false

}

}

/* Get all lyric lines */
let lines = document.querySelectorAll(".line")

/* Sync lyrics with music time */
music.addEventListener("timeupdate", ()=>{

let currentTime = music.currentTime

lines.forEach((line, index)=>{

/* Current lyric time */
let time = line.getAttribute("data-time")

/* Next lyric time */
let nextLine = lines[index+1]
let nextTime = nextLine ? nextLine.getAttribute("data-time") : null


/* Activate lyric when time matches */
if(currentTime >= time && (!nextTime || currentTime < nextTime)){

/* Remove previous active line */
lines.forEach(l=>l.classList.remove("active"))

/* Highlight current lyric */
line.classList.add("active")

/* Auto scroll lyric to center */
line.scrollIntoView({
behavior:"smooth",
block:"center"
})

}

})

})