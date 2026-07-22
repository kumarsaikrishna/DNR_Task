function showSection(sectionId){

let sections=document.getElementsByClassName("section");

for(let i=0;i<sections.length;i++){

sections[i].style.display="none";

}

document.getElementById(sectionId).style.display="block";

}

function logout(){

window.location.href="index.html";

}