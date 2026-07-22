window.onload=function(){

loadDashboard();

showStudents();

showFaculty();

}

function showPage(page){

document.getElementById("dashboard").style.display="none";

document.getElementById("students").style.display="none";

document.getElementById("faculty").style.display="none";

document.getElementById(page).style.display="block";

}

function loadDashboard(){

document.getElementById("studentCount").innerHTML=students.length;

document.getElementById("facultyCount").innerHTML=faculty.length;

}

function showStudents(){

let tbody=document.querySelector("#studentTable tbody");

tbody.innerHTML="";

students.forEach((s,index)=>{

tbody.innerHTML+=`

<tr>

<td>${s.studentId}</td>

<td>${s.name}</td>

<td>${s.group}</td>

<td>${s.year}</td>

<td>${s.phone}</td>

<td>

<button

class="edit"

onclick="editStudent(${index})">

Edit

</button>

<button

class="delete"

onclick="deleteStudent(${index})">

Delete

</button>

</td>

</tr>

`;

});

}

function showFaculty(){

let tbody=document.querySelector("#facultyTable tbody");

tbody.innerHTML="";

faculty.forEach((f,index)=>{

tbody.innerHTML+=`

<tr>

<td>${f.employeeId}</td>

<td>${f.name}</td>

<td>${f.department}</td>

<td>${f.phone}</td>

<td>

<button

class="edit"

onclick="editFaculty(${index})">

Edit

</button>

<button

class="delete"

onclick="deleteFaculty(${index})">

Delete

</button>

</td>

</tr>

`;

});

}

function deleteStudent(index){

if(confirm("Delete Student?")){

students.splice(index,1);

showStudents();

loadDashboard();

}

}

function deleteFaculty(index){

if(confirm("Delete Faculty?")){

faculty.splice(index,1);

showFaculty();

loadDashboard();

}

}

function editStudent(index){

alert("Edit Student : "+students[index].name);

}

function editFaculty(index){

alert("Edit Faculty : "+faculty[index].name);

}

function searchStudents(){

let value=document.getElementById("studentSearch").value.toLowerCase();

let rows=document.querySelectorAll("#studentTable tbody tr");

rows.forEach(r=>{

r.style.display=r.innerText.toLowerCase().includes(value)?"":"none";

});

}

function searchFaculty(){

let value=document.getElementById("facultySearch").value.toLowerCase();

let rows=document.querySelectorAll("#facultyTable tbody tr");

rows.forEach(r=>{

r.style.display=r.innerText.toLowerCase().includes(value)?"":"none";

});

}

function logout(){

location.href="index.html";

}