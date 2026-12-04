function showResults(grades) {
  let gradesString = "";

  for (let i = 0; i < grades.length; i++) {
    gradesString += grades[i];
    if (i < grades.length - 1) {
      gradesString += ", ";
    }
  }

  console.log("===== АНАЛІЗ ОЦІНОК =====");
  console.log("");
  console.log("Оцінки студента: " + gradesString);
  console.log("");
  console.log("Кількість оцінок: " + grades.length);
  console.log("Середній бал: " + calculateAverage(grades));
  console.log("Найвища оцінка: " + findMaxGrade(grades));
  console.log("Кількість високих оцінок: " + countHighGrades(grades));
  console.log("");
  console.log("=========================");
}

showResults(grades);