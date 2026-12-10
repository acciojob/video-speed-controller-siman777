const inputs = document.querySelectorAll('.controls input');

function handleUpdate() {
    const suffix = this.dataset.sizing || '';
    document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix);
}

inputs.forEach(input => input.addEventListener('change', handleUpdate));
inputs.forEach(input => input.addEventListener('mousemove', handleUpdate));

//-------------------------------------------------------------------------------------------------------------


//important
const video = document.querySelector(".flex");
const progressFilled=document.querySelector(".progress-filled");
video.addEventListener("timeupdate",()=>{
    if(!video.duration) return;
    const percent=(video.currentTime/video.duration)*100;
    progressFilled.style.width =`${percent}%`;
})


const speedBar = document.querySelector(".speed-bar");

speedBar.addEventListener("click", () => {
    video.playbackRate = 2;
    speedBar.textContent = "2x";
})


const rewind = document.querySelector(".rewind-bar");
rewind.addEventListener("click", () => {
    video.currentTime -= 10;
})

const forward = document.querySelector(".forward-bar");
forward.addEventListener("click", () => {
    video.currentTime += 25;
})

const play = document.querySelector(".play-bar");
play.addEventListener("click", () => {
    if (video.paused) {
        video.play();
        play.innerHTML = `&#10074 &#10074`;
    }
    else {
        video.pause();
        play.innerHTML = `&#9658`;
    }
})




const set_volume = document.querySelector(".set_volume");
set_volume.addEventListener("click", () => {
    const v = Number(document.querySelector(".v").value);
    video.volume = v;
})
