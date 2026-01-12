//Intersection: In TypeScript, we can use intersection types to combine multiple types into a single type
// that has all the properties and methods of each type. 
// Intersection types are created using the & operator.

// Define two types
type Employee = {
  name: string;
  role: string;
};

type Manager = {
  department: string;
  employeesManaged: number;
};

// Create an intersection type
type ManagerWithEmployeeInfo = Employee & Manager;

// Create an object that conforms to the intersection type
const manager: ManagerWithEmployeeInfo = {
  name: 'Alice',
  role: 'Manager',
  department: 'HR',
  employeesManaged: 10,
};

// Access properties
console.log(manager.name); // Alice
console.log(manager.role); // Manager
console.log(manager.department); // HR
console.log(manager.employeesManaged); // 10