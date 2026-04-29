var songs= ['songs/song1.mpeg','songs/song2.mpeg','songs/song3.mpeg','songs/song4.mp3','songs/song5.mp3'];
var singerImage = ['img/tu chahiye.jpg','img/vo din.jpg','img/pehli dafa.jpg','img/honey.jpg','img/Gori_Tere_Pyaar_Mein.jpg',]
var videos=['vdo/backvdo.mp4','vdo/backvdo.mp4','vdo/backvdo.mp4','vdo/backvdo.mp4','vdo/backvdo.mp4'];
var songsname = ['Tu chahiye','vo din', 'Pehli Dafa','Blue Eyes','Gori_Tere_Pyar_Mein'];
var singername =['Atif Aslam','arijit singh', 'Atif Aslam','Honey Singh','Mika Singh'];


var player=document.getElementById('player');
var simg= document.getElementById('singimg');
var backvdo= document.getElementById('video');
var songName= document.getElementById('songname');
var singer= document.getElementById('singname');
var playIcon = document.getElementById("playIcon");
var progress = document.getElementById("progress");


var index = 0;

function load(){
    player.src = songs[index];
    simg.src = singerImage[index];
    backvdo.src= videos[index];
    songName.innerHTML=songsname[index];
    singer.innerHTML=singername[index];
    backvdo.pause();
    progress.value = 0;

}
load();

function playPause(){
    if(player.paused){
        player.play();
        backvdo.play();
        playIcon.classList.remove("fa-play");
        playIcon.classList.add("fa-pause");
        

    }
    else{
        player.pause();
        backvdo.pause();
        playIcon.classList.remove("fa-pause");
        playIcon.classList.add("fa-play");
    }
}
function next(){
    index = (index + 1) % songs.length;
    load();
    player.play();
    playIcon.classList.remove("fa-play");
    playIcon.classList.add("fa-pause");
}

function prev(){
    index = (index - 1 + songs.length) % songs.length;
    load();
    player.play();
    playIcon.classList.remove("fa-play");
    playIcon.classList.add("fa-pause");
}

// player.onloadedmetadata = function(){
//     progress.max = player.duration;
// }

// player.ontimeupdate = function(){
//     progress.value = player.currentTime;
// }
// progress.oninput = function(){
//     player.currentTime = progress.value;
// }
player.addEventListener("loadedmetadata", function () {
    progress.max = player.duration;
});

player.addEventListener("timeupdate", function () {
    progress.value = player.currentTime;
});

progress.addEventListener("input", function () {
    player.currentTime = progress.value;
});