console.log("Welcome to Spotify");

let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let timestamps = document.querySelectorAll('.timestamp');

let songs = [
  { songName: "Teen Baan Ke Dhari", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
  { songName: "Chand Chhupa Badal Me", filePath: "songs/2.mp3", coverPath: "covers/2.jpeg" },
  { songName: "Chand Se Parda Kijiye", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
  { songName: "Tu Pyaar Hai Kisi Aur Ka", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
  { songName: "Zara Si Dil Me De Jagah Tu", filePath: "songs/5.mp3", coverPath: "covers/5.jpg" },
];

// Load song details
songItems.forEach((element, i) => {
  element.querySelector("img").src = songs[i].coverPath;
  element.querySelector(".songName").innerText = songs[i].songName;
});

// Master Play
masterPlay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play().catch(() => console.warn("Autoplay blocked"));
    masterPlay.classList.replace("fa-circle-play", "fa-circle-pause");
    gif.style.opacity = 1;
  } else {
    audioElement.pause();
    masterPlay.classList.replace("fa-circle-pause", "fa-circle-play");
    gif.style.opacity = 0;
  }
});

// Progress bar update and timestamp
audioElement.addEventListener("timeupdate", () => {
  if (!isNaN(audioElement.duration)) {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
    timestamps[songIndex].innerText = formatTime(audioElement.currentTime);
  }
});

myProgressBar.addEventListener("input", () => {
  if (!isNaN(audioElement.duration)) {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
  }
});

function formatTime(sec) {
  let min = Math.floor(sec / 60);
  let secLeft = Math.floor(sec % 60);
  return `${min}:${secLeft < 10 ? "0" + secLeft : secLeft}`;
}

const makeAllPlays = () => {
  document.querySelectorAll(".songItemPlay").forEach((el) => {
    el.classList.replace("fa-circle-pause", "fa-circle-play");
  });
};

// Individual play
document.querySelectorAll(".songItemPlay").forEach((element, i) => {
  element.addEventListener("click", (e) => {
    makeAllPlays();
    songIndex = i;
    e.target.classList.replace("fa-circle-play", "fa-circle-pause");
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    gif.style.opacity = 1;
    masterPlay.classList.replace("fa-circle-play", "fa-circle-pause");
  });
});

// Next / Previous
document.getElementById("next").addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  playSong(songIndex);
});

document.getElementById("previous").addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  playSong(songIndex);
});

function playSong(index) {
  audioElement.src = songs[index].filePath;
  masterSongName.innerText = songs[index].songName;
  audioElement.currentTime = 0;
  audioElement.play();
  gif.style.opacity = 1;
  masterPlay.classList.replace("fa-circle-play", "fa-circle-pause");
}

