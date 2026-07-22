const students = [
{
    id:1,
    username:"saikrishna",
    password:"123",

    studentId:"DNR001",

    name:"Sai Krishna",

    gender:"Male",

    dob:"2004-01-10",

    phone:"9876543210",

    email:"saikrishna@gmail.com",

    group:"B.Sc Computers",

    year:"III Year",

    address:"Tadepalligudem",

    photo:"images/student1.png",

    attendance:[
        {month:"January",year:2025,date:"01",status:"Present"},
        {month:"January",year:2025,date:"02",status:"Present"},
        {month:"January",year:2025,date:"03",status:"Absent"}
    ],

    marks:[
        {year:"III Year",semester:"1",subject:"Java",marks:95},
        {year:"III Year",semester:"1",subject:"Python",marks:92},
        {year:"III Year",semester:"1",subject:"DBMS",marks:90}
    ],

    projects:[
        {
            name:"DNR College Portal",
            technology:"HTML CSS JavaScript",
            guide:"Ravi Sir",
            status:"Completed"
        },
        {
            name:"Library Management",
            technology:"Java",
            guide:"Prasad Sir",
            status:"Completed"
        }
    ]
},

{
    id:2,

    username:"karthik",

    password:"123",

    studentId:"DNR002",

    name:"Karthik",

    gender:"Male",

    dob:"2003-12-08",

    phone:"9999999999",

    email:"karthik@gmail.com",

    group:"B.Com",

    year:"II Year",

    address:"Rajahmundry",

    photo:"images/student2.png",

    attendance:[],

    marks:[],

    projects:[]
}
];

const faculty = [

{
    id:1,

    username:"ramesh",

    password:"123",

    employeeId:"EMP001",

    name:"Ramesh Kumar",

    department:"Computer Science",

    qualification:"M.Tech",

    phone:"8888888888",

    email:"ramesh@gmail.com",

    attendance:[
        {month:"January",year:2025,date:"01",status:"Present"},
        {month:"January",year:2025,date:"02",status:"CL"}
    ],

    questionPapers:[
        {
            subject:"Java",
            semester:"1"
        },
        {
            subject:"Python",
            semester:"2"
        }
    ],

    payslips:[
        {month:"January"},
        {month:"February"},
        {month:"March"}
    ]
}
];

const admins=[
{
    username:"admin",
    password:"123",
    name:"Administrator"
}
];