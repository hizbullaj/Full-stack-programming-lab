class Student {
  constructor(id, name, semester, courses) {
    this.id = id;
    this.name = name;
    this.semester = semester;
    this.courses = courses;
  }
  getCard() {
    return `
      <div class="student-card">
        <h3>👤 ${this.name}</h3>
        <p><span>ID:</span> ${this.id}</p>
        <p><span>Semester:</span> ${this.semester}</p>
        <p><span>Courses:</span> ${this.courses.join(', ')}</p>
      </div>`;
  }
}
const student1 = new Student(101, 'Ali Hassan',  '5th', ['Math', 'Physics', 'Programming']);
const student2 = new Student(102, 'Sara Khan',   '3rd', ['English', 'Chemistry', 'Biology']);
const student3 = new Student(103, 'Umar Farooq', '7th', ['AI', 'Data Science', 'Networks']);
let students = [student1, student2, student3];
const studentList = document.getElementById('studentList');
let output = '';
students.forEach(s => output += s.getCard());
studentList.innerHTML = output;