class Course {
  name: string;
  grade: number;

  constructor(name: string, grade: number) {
    this.name = name;
    this.grade = grade;
  }
}

class Student {
  id: number;
  name: string;
  courses: Course[] = [];

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  addCourse(course: Course): void {
    this.courses.push(course);
  }

  getAverage(): number {
    let total = 0;
    for (let c of this.courses) {
      total += c.grade;
    }
    return total / this.courses.length;
  }

  printInfo(): void {
    console.log(`\nID: ${this.id}, Name: ${this.name}`);
    for (let c of this.courses) {
      console.log(`- ${c.name}: ${c.grade}`);
    }
    console.log(`Average: ${this.getAverage()}`);
  }
}

const s1 = new Student(1, "Alice");
s1.addCourse(new Course("Math", 80));
s1.addCourse(new Course("English", 90));
s1.addCourse(new Course("Physics", 85));
s1.addCourse(new Course("Programming", 95));

const s2 = new Student(2, "Bob");
s2.addCourse(new Course("Math", 70));
s2.addCourse(new Course("English", 75));
s2.addCourse(new Course("Physics", 88));
s2.addCourse(new Course("Programming", 82));

const s3 = new Student(3, "Charlie");
s3.addCourse(new Course("Math", 92));
s3.addCourse(new Course("English", 89));
s3.addCourse(new Course("Physics", 84));
s3.addCourse(new Course("Programming", 90));

const students: Student[] = [s1, s2, s3];

console.log("=== ข้อมูลนักศึกษา (ก่อนเพิ่มรายวิชา) ===");
for (let st of students) {
  st.printInfo();
}

s1.addCourse(new Course("Database", 88));
s2.addCourse(new Course("Data Structures", 91));
s3.addCourse(new Course("Algorithms", 86));

console.log("=== ข้อมูลนักศึกษา (หลังเพิ่มรายวิชา) ===");
for (let st of students) {
  st.printInfo();
}
