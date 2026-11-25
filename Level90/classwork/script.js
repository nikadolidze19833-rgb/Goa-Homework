//1)
let numbers = [10, 20, 10, 30, 40, 20, 50];

let uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers);



//2.0)
let students = new Map();

// 2.1) – (set)
students.set("გიორგი", 95);
students.set("ნიკა", 85);
students.set("ანა", 90);

console.log(students);

// 2.2) – (has)
console.log(students.has("გიორგი"));

// 2.3) – (delete)
students.delete("ნიკა");

console.log(students);

// 2.4) – (get)
console.log(students.get("ანა"));

// 2.5) – (clear)
students.clear();

console.log(students);