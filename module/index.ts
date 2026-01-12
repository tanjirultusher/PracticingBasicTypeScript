import { studentName, studentAge } from './Student';
// import { studentName as name , studentAge as age } from './Student';
// import * as StudentInfo from './Student';

function displayInfo(): void {
    console.log(`${studentName} is ${studentAge} years old.`);
}

displayInfo();
