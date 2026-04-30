const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma =new PrismaClient(); 

app.use(express.json());

app.get("/", (req ,res) => {
    res.send("nagul krithika ia working..");
})

app.get("/students", async(req , res) => {
    const studentDATA = await prisma.students.findMany();
    res.send(studentDATA);

});

app.get("/student/:roll_no", async (req , res) => {
    const { roll_no } = req.params;
    //console.log(roll_no);
    const studentDATAById = await prisma.students.findUnique({
        where: {
            roll_no: roll_no,
        }
    })
    res.json(studentDATAById);
});

app.post("/students", async (req , res) => {
    const data = req.body;
    console.log(data);
    const newstudentData = await prisma.students.create({
        data:{
            roll_no: data.roll_no,
            name: data.name,
            grade: data.grade,
            bloodgroup: data.bloodgroup,
            rank: data.rank,
        },
    });
    res.send("data added", newstudentData);

});

app.put("/student" , async (req , res) => {
    const data = req.body;
    const newUpdatedData = await prisma.students.update({
        where: {
            roll_no: data.roll_no,
        },
        data:{
             roll_no: data.roll_no,
            name: data.name,
            grade: data.grade,
            bloodgroup: data.bloodgroup,
            rank: data.rank,
         },
    });
    res.send("students data updata", newUpdatedData);
});

app.delete("/student" ,async (req , res)=>{
    const data = req.body;

   await prisma.students.delete({
        where: {
             roll_no: data.roll_no,
        },
    });

    res.send("student data deleted");
});

const PORT =9000;

app.listen(PORT, () => {
    console.log("nagul krithika is ready to work", PORT);
});