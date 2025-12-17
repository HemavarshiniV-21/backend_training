const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let students = [
    { id: 1, name: 'aswi' },
    { id: 2, name: 'hema' },
];

app.get('/', (req, res) => {
    res.send('Student Management System');
});

app.get('/students', (req, res) => {
    res.json(students);
});

app.get('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);

    if (student) {
        res.json(student);
    } else {
        res.status(404).send('Student not found');
    }
});


app.post('/students', (req, res) => {
    const {name,course}= req.body;
    const newStudent = { id: students.length + 1, name, course };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.put('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const { name, course } = req.body;
    const student = students.find(s => s.id === studentId);     
    if (student) {
        student.name = name || student.name;
        student.course = course || student.course;
        res.json(student);
    }   else {     
        res.status(404).send('Student not found');
    }       
});

app.delete('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === studentId);      
    if (index !== -1) {
        students.splice(index, 1);
        res.status(204).send();
    }   else {
        res.status(404).send('Student not found');
    }   
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});