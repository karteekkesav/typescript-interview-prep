"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var scores = [90, 85, 100];
var names = ["Asha", "Ravi", "Mira"];
var mixedValues = ["userId", 101];
var doubledScores = scores.map(function (score) { return score * 2; });
var passingScores = scores.filter(function (score) { return score >= 90; });
var totalScore = scores.reduce(function (total, score) { return total + score; }, 0);
var firstHighScore = scores.find(function (score) { return score > 95; });
var userTuple = [1, "Asha"];
var userDetailsTuple = [1, "Asha", true];
var point = [10, 20];
var response = [200, "Success"];
var labeledUser = [2, "Ravi", false];
var resultWithoutDescription = ["TypeScript Docs", "https://www.typescriptlang.org"];
var resultWithDescription = [
    "TypeScript Docs",
    "https://www.typescriptlang.org",
    "Official TypeScript documentation"
];
function getUserInfo() {
    return [3, "Mira"];
}
var _a = getUserInfo(), userId = _a[0], userName = _a[1];
var readonlyRoles = ["admin", "editor"];
console.log("Names:", names);
console.log("Mixed values:", mixedValues);
console.log("Doubled scores:", doubledScores);
console.log("Passing scores:", passingScores);
console.log("Total score:", totalScore);
console.log("First high score:", firstHighScore !== null && firstHighScore !== void 0 ? firstHighScore : "No high score found");
console.log("Tuple user:", userTuple);
console.log("User details tuple:", userDetailsTuple);
console.log("Point tuple:", point);
console.log("Response tuple:", response);
console.log("Labeled tuple:", labeledUser);
console.log("Search result without description:", resultWithoutDescription);
console.log("Search result with description:", resultWithDescription);
console.log("Tuple returned from function:", userId, userName);
console.log("Readonly roles:", readonlyRoles);
