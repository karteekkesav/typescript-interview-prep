const language: string = "TypeScript";
const version: number = 5;
const isTyped: boolean = true;
const tags: string[] = ["types", "javascript", "node"];
const point: [number, number] = [10, 20];

function logMessage(message: string): void {
  console.log(message);
}

function parseUnknown(value: unknown): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  return "Value is not a string";
}

function fail(message: string): never {
  throw new Error(message);
}

function sendSms(phone: string, message: string): void {
  console.log(`Sending "${message}" to ${phone}`);
}

function blockUser(reason: string): never {
  throw new Error(reason);
}

function showValidationMessage(message: string): void {
  console.log(`Validation message: ${message}`);
}

function stopFormSubmit(message: string): never {
  throw new Error(message);
}

function warnUser(): void {
  console.log("Password is weak");
}

function rejectUser(): never {
  throw new Error("Password is invalid");
}

function demonstrateAny(value: any): void {
  console.log("any value:", value);
  console.log("any lets us access anything at compile time.");
}

function demonstrateUnknown(value: unknown): void {
  if (typeof value === "string") {
    console.log("unknown narrowed to string:", value.toUpperCase());
    return;
  }

  if (typeof value === "number") {
    console.log("unknown narrowed to number:", value.toFixed(2));
    return;
  }

  console.log("unknown value needs a type check before use.");
}

function getValueAsAny(): any {
  return "hello from any";
}

function getValueAsUnknown(): unknown {
  return "hello from unknown";
}

function parseJsonAsAny(json: string): any {
  return JSON.parse(json);
}

function parseJsonAsUnknown(json: string): unknown {
  return JSON.parse(json);
}

function hasName(value: unknown): value is { name: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof (value as { name: unknown }).name === "string"
  );
}

type RequestState = "loading" | "success" | "error";

function assertNever(value: never): never {
  throw new Error(`Unhandled value: ${value}`);
}

function describeState(state: RequestState): string {
  switch (state) {
    case "loading":
      return "Request is loading.";
    case "success":
      return "Request succeeded.";
    case "error":
      return "Request failed.";
    default:
      return assertNever(state);
  }
}

logMessage(`${language} ${version} typed: ${isTyped}`);
console.log("Tags:", tags);
console.log("Point:", point);
console.log("Unknown parsed:", parseUnknown("interview"));

sendSms("9999999999", "Your OTP is 1234");
console.log("This line runs after sendSms because sendSms returns void.");
showValidationMessage("Password should contain at least 8 characters.");
warnUser();
console.log("This line runs after warnUser because warnUser returns void.");

demonstrateAny("This could be anything");
demonstrateUnknown("interview");
demonstrateUnknown(42);
demonstrateUnknown({ topic: "basic types" });

const anyResult = getValueAsAny();
console.log("Function returning any:", anyResult.toUpperCase());
console.log("any return allows unsafe calls at compile time.");

const unknownResult = getValueAsUnknown();
if (typeof unknownResult === "string") {
  console.log("Function returning unknown after narrowing:", unknownResult.toUpperCase());
}

const anyUser = parseJsonAsAny('{"name":"Asha","age":25}');
console.log("any API user name:", anyUser.name);

const unknownUser = parseJsonAsUnknown('{"name":"Ravi","age":30}');
if (hasName(unknownUser)) {
  console.log("unknown API user name after type guard:", unknownUser.name);
}

console.log("Never exhaustive check:", describeState("success"));

try {
  fail("Example never function");
} catch (error) {
  console.log("Caught expected error:", error instanceof Error ? error.message : "Unknown error");
}

try {
  blockUser("Invalid password");
  console.log("This line will not run after blockUser.");
} catch (error) {
  console.log("Caught blockUser error:", error instanceof Error ? error.message : "Unknown error");
}

try {
  stopFormSubmit("Email is required");
  console.log("This line will not run after stopFormSubmit.");
} catch (error) {
  console.log("Caught form submit error:", error instanceof Error ? error.message : "Unknown error");
}

try {
  rejectUser();
  console.log("This line will not run after rejectUser.");
} catch (error) {
  console.log("Caught rejectUser error:", error instanceof Error ? error.message : "Unknown error");
}

export {};
