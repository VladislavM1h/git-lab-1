const users = [
  { name: "Сергій", email: "sergey@gmail.com", age: 30 },
  { name: "Володимир", email: "vladimir61@gmail.com", age: 61 },
  { name: "Станіслав", email: "stas@gmail.com", age: 25 }
];

for (const { name, email, age } of users) {
  console.log("Ім'я:", name);
  console.log("Email:", email);
  console.log("Вік:", age);
  console.log("---");
}