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


const set_speed = document.querySelector(".set_speed");

set_speed.addEventListener("click", (e) => {
    e.preventDefault();
    const val=Number(document.querySelector(".s").value);
    video.playbackRate = val;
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
        play.textContent = "❚ ❚"
    }
    else {
        video.pause();
        play.textContent = "►";
    }
})



const volumeInput = document.querySelector(".v");
const setVolumeButton = document.querySelector(".set_volume");
function updateVolume() {
    const volume = volumeInput.valueAsNumber;

    if (volume >= 0 && volume <= 1) {
        video.volume = volume;
    }
}

setVolumeButton.addEventListener("click", updateVolume);
volumeInput.addEventListener("input", updateVolume);