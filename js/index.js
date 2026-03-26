import { playlist } from "../data/data.js";
const playBtn = document.querySelector('#play');
const nextAudBtn = document.querySelector('#next-aud');
const prevAudBtn = document.querySelector('#prev-aud');
const currentMusicName = document.querySelector('#current-music-name');
const currentArtistName = document.querySelector('#current-artist-name');
const currentMusicIcon = document.querySelector('#current-music-icon');
const progressBarEl = document.querySelector('#progress-bar');
const progressEl = document.querySelector('#progress');
const volumeProgressEl = document.querySelector('#volume-progress');
const volumeProgressBarEl = document.querySelector('#volume-progress-bar');
const audioTimelineEl = document.querySelector('.audio-timline');


let playlist_cache = playlist;
let isPlaying = false;
let currentMusicIndex = Math.round(playlist_cache.length / 2);
let currentMusic = new Audio(playlist_cache[currentMusicIndex].link)


function play() {


    if(isPlaying){
        currentMusic.pause()
        isPlaying = false;
        playBtn.querySelector('img').src = '../assets/play.svg';  
    }else{
        currentMusic.play()
        isPlaying = true;
        playBtn.querySelector('img').src = '../assets/pause.svg';
    }

    updateMusicInfo()

}

function updateMusicInfo(){
    let current_music = playlist_cache[currentMusicIndex];
    currentMusicIcon.src = current_music.icon;
    currentMusicName.innerHTML = current_music.name;
    currentArtistName.innerHTML  = current_music.artist;
} 

function nextMusic(){
    if(currentMusicIndex == playlist_cache.length - 1){
        currentMusicIndex = 0;
    }else{
        currentMusicIndex++;
    }
    
    currentMusic.src = playlist_cache[currentMusicIndex].link;
    play();
    currentMusic.play();
}

function prevMusic(){
    if(currentMusicIndex == 0){
        currentMusicIndex = playlist_cache.length - 1;
    }else{
        currentMusicIndex--;
    }
    
    currentMusic.src = playlist_cache[currentMusicIndex].link;
    play();
    currentMusic.play();
}

function formatTime(time){
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    let temp = `${String(mins).padStart(2,'0')} : ${String(secs).padStart(2,'0')}`
    return temp;
}

function updateAudioProgress(){
    const percent = (100 * currentMusic.currentTime) / currentMusic.duration;
    progressBarEl.style.width = percent + `%`
    audioTimelineEl.innerHTML = formatTime(currentMusic.currentTime)
}

function handleRewind(e){
    const width = progressEl.clientWidth;
    const clickX = e.offsetX;
    currentMusic.currentTime = (clickX / width) * currentMusic.duration;
}

function updateVolumeProgress(){
    const percent = (100 * currentMusic.currentTime) / currentMusic.duration;
    if(currentMusic.volume == 0){
        volumeProgressBarEl.style.width = percent + `%`
    }
}

function handleVolume(e){
    const width = volumeProgressEl.clientWidth;
    const clickX = e.offsetX;
    currentMusic.volume = Math.round((clickX / width) * currentMusic.duration) / 100;

}

// Math.round() Округляет число стандартным образом
// Math.floor()Округляет число до нижнего уровня
// Math.ceil()Округляет число до верхнего уровня
currentMusic.ontimeupdate = updateAudioProgress;
currentMusic.onvolumechange = updateVolumeProgress;
nextAudBtn.onclick = nextMusic;
prevAudBtn.onclick = prevMusic;
volumeProgressEl.onclick = handleVolume;
progressEl.onclick = handleRewind;
playBtn.onclick = play;