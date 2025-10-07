const fs = require("fs");
const File = "employees.json";

if (!fs.existsSync(File)) {
  fs.writeFileSync(File, JSON.stringify([], null, 2));
}

const employees = JSON.parse(fs.readFileSync(File, "utf8"));
if(employees.length > 0){
console.log("Aktualni pracownicy:", employees);    
} else {
    console.log("Brak aktualnych pracowników");
}

const newEmployee = {
  id: employees.length + 1,
  name: "Antoni Nowak",
  position: "Sprzątacz",
};

employees.push(newEmployee);

fs.writeFileSync(File, JSON.stringify(employees, null, 2));

console.log(`Dodano pracownika o id: ${newEmployee.id}`);

const found = employees.find(e => e.id === newEmployee.id);
console.log("Nowy pracownik:", found);
