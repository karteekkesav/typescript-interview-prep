function add(a: number, b: number): number {
  return a + b;
}

function greet(name = "Guest"): string {
  return `Hello, ${name}`;
}

function runTask(taskName: string, callback: (name: string) => void): void {
  callback(taskName);
}

function formatValue(value: string): string;
function formatValue(value: number): string;
function formatValue(value: string | number): string {
  if (typeof value === "number") {
    return value.toFixed(2);
  }

  return value.trim().toUpperCase();
}

console.log("Add:", add(10, 5));
console.log(greet());
console.log(greet("Asha"));
runTask("TypeScript practice", (name) => console.log("Running:", name));
console.log("Formatted string:", formatValue(" interview "));
console.log("Formatted number:", formatValue(42));

export {};
