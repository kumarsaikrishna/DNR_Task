function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    // Student
    let student = students.find(x =>
        x.username === username &&
        x.password === password
    );

    if(student){
        localStorage.setItem("loggedUser", JSON.stringify(student));
        localStorage.setItem("role", "student");
        window.location.href = "student-dashboard.html";
        return;
    }

    // Faculty
    let facultyUser = faculty.find(x =>
        x.username === username &&
        x.password === password
    );

    if(facultyUser){
        localStorage.setItem("loggedUser", JSON.stringify(facultyUser));
        localStorage.setItem("role", "faculty");
        window.location.href = "faculty-dashboard.html";
        return;
    }

    // Admin
    let admin = admins.find(x =>
        x.username === username &&
        x.password === password
    );

    if(admin){
        localStorage.setItem("loggedUser", JSON.stringify(admin));
        localStorage.setItem("role", "admin");
        window.location.href = "admin-dashboard.html";
        return;
    }

    alert("Invalid Username or Password");
}