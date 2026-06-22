const scores: number[] = [90, 85, 100];
const names: Array<string> = ["Asha", "Ravi", "Mira"];
const mixedValues: Array<string | number> = ["userId", 101];

const doubledScores = scores.map((score) => score * 2);
const passingScores = scores.filter((score) => score >= 90);
const totalScore = scores.reduce((total, score) => total + score, 0);
const firstHighScore = scores.find((score) => score > 95);

const userTuple: [number, string] = [1, "Asha"];
const userDetailsTuple: [number, string, boolean] = [1, "Asha", true];
const point: [number, number] = [10, 20];
const response: [number, string] = [200, "Success"];

type UserTuple = [id: number, name: string, isActive: boolean];
type ReadonlyUserTuple = readonly [id: number, name: string];
type SearchResult = [title: string, url: string, description?: string];

const labeledUser: UserTuple = [2, "Ravi", false];
const tupleWithPush: [number, string] = [4, "Kiran"];
tupleWithPush.push("admin");

const readonlyUserTuple: ReadonlyUserTuple = [5, "Neha"];
// readonlyUserTuple.push("admin"); // Error: readonly tuples do not allow push.

const resultWithoutDescription: SearchResult = ["TypeScript Docs", "https://www.typescriptlang.org"];
const resultWithDescription: SearchResult = [
  "TypeScript Docs",
  "https://www.typescriptlang.org",
  "Official TypeScript documentation"
];

function getUserInfo(): [number, string] {
  return [3, "Mira"];
}

// Avoid this in top-level script files:
// const [id, name] = getUserInfo();
// In files without export/import, `name` can conflict with a browser global.

const [userId, userName] = getUserInfo();
const readonlyRoles: readonly string[] = ["admin", "editor"];

console.log("Names:", names);
console.log("Mixed values:", mixedValues);
console.log("Doubled scores:", doubledScores);
console.log("Passing scores:", passingScores);
console.log("Total score:", totalScore);
console.log("First high score:", firstHighScore ?? "No high score found");
console.log("Tuple user:", userTuple);
console.log("User details tuple:", userDetailsTuple);
console.log("Point tuple:", point);
console.log("Response tuple:", response);
console.log("Labeled tuple:", labeledUser);
console.log("Tuple after push, not recommended:", tupleWithPush);
console.log("Readonly tuple, recommended:", readonlyUserTuple);
console.log("Search result without description:", resultWithoutDescription);
console.log("Search result with description:", resultWithDescription);
console.log("Tuple returned from function:", userId, userName);
console.log("Readonly roles:", readonlyRoles);

export {};
