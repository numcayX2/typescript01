interface Employee {
  id: string;
  name: string;
  position: string;
  salary: number;
}

const employees: Employee[] = [
  { id: "001", name: "john", position: "manager", salary: 90000 },
  { id: "002", name: "jane", position: "developer", salary: 45000 },
  { id: "003", name: "alpha", position: "designer", salary: 40000 },
  { id: "004", name: "beta", position: "tester", salary: 35000 },
  { id: "005", name: "charlie", position: "support", salary: 32000 },
];

function find(name: string) {
  return employees.find((e) => e.name === name);
}

console.log("All Demployees:");

employees.forEach((e) => {
  console.log("id: " + e.id + "name: " + e.name + "position: " + e.position + "salary: " + e.salary);
});

const result = find("john");
if (result) {
  console.log("Employee result -->", result);
} else {
  console.log("Employee not found!!");
}
