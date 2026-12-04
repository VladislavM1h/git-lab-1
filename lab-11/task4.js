function countHighGrades(grades) {
  let count = 0;

  for (let i = 0; i < grades.length; i++) {
    if (grades[i] >= 10) {
      count++;
    }
  }

  return count;
}

console.log("Кількість високих оцінок: " + countHighGrades(grades));