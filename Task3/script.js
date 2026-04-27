// Image Carousel
let images = [
"https://picsum.photos/600/300?random=1",
"https://picsum.photos/600/300?random=2",
"https://picsum.photos/600/300?random=3",
"https://picsum.photos/600/300?random=4"
];

let index = 0;

function nextImage(){
index++;
if(index >= images.length){
index = 0;
}
document.getElementById("slider").src = images[index];
}

function prevImage(){
index--;
if(index < 0){
index = images.length - 1;
}
document.getElementById("slider").src = images[index];
}

// Quiz
function checkAnswer(ans){

let result = document.getElementById("quizResult");

if(ans === "a"){
result.innerHTML = "✅ Correct Answer!";
result.style.color = "#00ff99";
}
else{
result.innerHTML = "❌ Wrong Answer!";
result.style.color = "yellow";
}
}

// API Fetch
async function getJoke(){

let jokeBox = document.getElementById("joke");
jokeBox.innerHTML = "Loading...";

try{
let response = await fetch("https://official-joke-api.appspot.com/random_joke");
let data = await response.json();

jokeBox.innerHTML = data.setup + " 😂 " + data.punchline;
}
catch(error){
jokeBox.innerHTML = "Failed to load joke.";
}

}