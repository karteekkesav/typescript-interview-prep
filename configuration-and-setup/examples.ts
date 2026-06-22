const setupCommands = [
  "npm install",
  "npm run check",
  "npm run example -- arrays/examples.ts",
  "npm run build"
];

console.log("Useful project commands:");

setupCommands.forEach((command, index) => {
  console.log(`${index + 1}. ${command}`);
});

export {};
