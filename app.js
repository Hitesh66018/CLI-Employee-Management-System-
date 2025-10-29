const readline = require('readline-sync');

let employees = [];

function addEmployee() {
  const name = readline.question('Enter employee name: ');
  const age = readline.questionInt('Enter employee age: ');
  const role = readline.question('Enter employee role: ');
  employees.push({ id: employees.length + 1, name, age, role });
  console.log('✅ Employee added successfully!\n');
}

function viewEmployees() {
  console.log('\n👥 Employee List:');
  if (employees.length === 0) {
    console.log('No employees found.\n');
  } else {
    employees.forEach(emp => {
      console.log(`ID: ${emp.id} | Name: ${emp.name} | Age: ${emp.age} | Role: ${emp.role}`);
    });
    console.log();
  }
}

function updateEmployee() {
  const id = readline.questionInt('Enter employee ID to update: ');
  const emp = employees.find(e => e.id === id);
  if (!emp) {
    console.log('❌ Employee not found!\n');
    return;
  }
  emp.name = readline.question(`Enter new name (${emp.name}): `) || emp.name;
  emp.age = readline.questionInt(`Enter new age (${emp.age}): `) || emp.age;
  emp.role = readline.question(`Enter new role (${emp.role}): `) || emp.role;
  console.log('✅ Employee updated successfully!\n');
}

function deleteEmployee() {
  const id = readline.questionInt('Enter employee ID to delete: ');
  employees = employees.filter(e => e.id !== id);
  console.log('🗑️ Employee deleted successfully!\n');
}

function mainMenu() {
  while (true) {
    console.log('===== Employee Management System =====');
    console.log('1. Add Employee');
    console.log('2. View Employees');
    console.log('3. Update Employee');
    console.log('4. Delete Employee');
    console.log('5. Exit');
    const choice = readline.questionInt('Enter your choice: ');

    switch (choice) {
      case 1: addEmployee(); break;
      case 2: viewEmployees(); break;
      case 3: updateEmployee(); break;
      case 4: deleteEmployee(); break;
      case 5: console.log('👋 Exiting...'); return;
      default: console.log('❌ Invalid choice. Try again.\n');
    }
  }
}

mainMenu();
