function findMaxGrade(grades) {
  let max = grades[0];

  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > max) {
      max = grades[i];
    }
  }

  return max;
}

console.log("Найвища оцінка: " + findMaxGrade(grades));