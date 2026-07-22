function changeCategory(){

let category=document.getElementById("category").value;

document.getElementById("studentDiv").style.display="none";

document.getElementById("facultyDiv").style.display="none";

if(category=="Student"){

document.getElementById("studentDiv").style.display="block";

}

if(category=="Faculty"){

document.getElementById("facultyDiv").style.display="block";

}

}

function registerUser(){

let category=document.getElementById("category").value;

let user={

username:document.getElementById("username").value,

password:document.getElementById("password").value,

name:document.getElementById("name").value,

gender:document.getElementById("gender").value,

dob:document.getElementById("dob").value,

phone:document.getElementById("phone").value,

email:document.getElementById("email").value,

group:document.getElementById("group").value,

year:document.getElementById("yearJoin").value

};

if(category=="Student"){

user.studentId=document.getElementById("studentId").value;

user.attendance=[];

user.marks=[];

user.projects=[];

students.push(user);

alert("Student Registered Successfully");

}

else if(category=="Faculty"){

user.employeeId=document.getElementById("employeeId").value;

user.attendance=[];

user.questionPapers=[];

user.payslips=[];

faculty.push(user);

alert("Faculty Registered Successfully");

}

else{

alert("Please Select Category");

return;

}

console.log(students);

console.log(faculty);

window.location="index.html";

}