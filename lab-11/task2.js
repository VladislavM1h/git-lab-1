function calculateAverage(grades) {
  let sum = 0;

  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }

  const average = sum / grades.length;
  return average;
}

const grades = [10, 8, 12, 7, 9, 11];

console.log("Середній бал студента: " + calculateAverage(grades));