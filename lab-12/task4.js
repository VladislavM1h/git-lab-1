const person = {
  firstName: "Владислав",
  lastName: "Михайлов",
  age: 23
};

person.email = "vladyslavmykhailov@college.udhtu.edu.ua";
delete person.age;

console.log(person);