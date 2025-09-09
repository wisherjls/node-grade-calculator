// Grade calculation constants
const GRADE_A = 90;
const GRADE_B = 80;
const GRADE_C = 70;
const GRADE_D = 60;

// Converts a percent grade to a letter grade.
const calculateLetterGrade = (percentGrade) => {
  if (percentGrade >= GRADE_A) {
    return "A";
  }
  if (percentGrade >= GRADE_B) {
    return "B";
  }
  if (percentGrade >= GRADE_C) {
    return "C";
  }
  if (percentGrade >= GRADE_D) {
    return "D";
  }
  return "F";
};

// Test cases
const testGrades = [95, 87, 74, 58, 92, 68];

// Run tests and display results
for (const percentGrade of testGrades) {
  const letter = calculateLetterGrade(percentGrade);
  console.info(`Grade ${percentGrade}%: ${letter}`);
}
