"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var language = "TypeScript";
var version = 5;
var isTyped = true;
var tags = ["types", "javascript", "node"];
var point = [10, 20];
function logMessage(message) {
    console.log(message);
}
function parseUnknown(value) {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    return "Value is not a string";
}
function fail(message) {
    throw new Error(message);
}
logMessage("".concat(language, " ").concat(version, " typed: ").concat(isTyped));
console.log("Tags:", tags);
console.log("Point:", point);
console.log("Unknown parsed:", parseUnknown("interview"));
try {
    fail("Example never function");
}
catch (error) {
    console.log("Caught expected error:", error instanceof Error ? error.message : "Unknown error");
}
