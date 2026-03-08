let yes = document.getElementById("yes");
let no = document.getElementById("no");

let size = 20;

no.onclick = function(){

size = size + 10;
yes.style.fontSize = size + "px";
yes.style.padding = "15px 35px";

}

yes.onclick = function(){

window.location.href = "love.html";

}