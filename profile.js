// profile.js - my personal profile card

const firstName = "Teona";
const profession = "Teacher";
const learningGoal = "Become a Front-End Developer";
const isLearningProgramming = true;

let sessionsDone = 1;

// I completed one more session
sessionsDone = sessionsDone + 1;

// My profile card
console.log(`
----- MY PROFILE -----
Name: ${firstName}
Profession: ${profession}
Goal: ${learningGoal}
Learning programming: ${isLearningProgramming}
Sessions completed: ${sessionsDone}
----------------------
`);

// Data types
console.log(typeof firstName);
console.log(typeof sessionsDone);
console.log(typeof isLearningProgramming);