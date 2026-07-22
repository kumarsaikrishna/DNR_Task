function showSection(sectionId){

let sections=document.getElementsByClassName("section");

for(let i=0;i<sections.length;i++){

sections[i].style.display="none";

}

document.getElementById(sectionId).style.display="block";

}

function logout(){

location.href="index.html";

}

function downloadExcel(){

alert("Excel Downloaded Successfully.");

}

function uploadExcel(){

alert("Marks Uploaded Successfully.");

}

function uploadQuestionPaper(){

alert("Question Paper Uploaded Successfully.");

}

function downloadSlip(month){

alert(month+" Payslip Downloaded.");

}