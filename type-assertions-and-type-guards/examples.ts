type User = {
  id: number;
  name: string;
};

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    typeof (value as { id: unknown }).id === "number" &&
    typeof (value as { name: unknown }).name === "string"
  );
}

function printUnknown(value: unknown): void {
  if (typeof value === "string") {
    console.log("String:", value.toUpperCase());
    return;
  }

  if (isUser(value)) {
    console.log("User:", value.name);
    return;
  }

  console.log("Unsupported value");
}

const parsedJson: unknown = JSON.parse('{"id":1,"name":"Asha"}');
const maybeText: unknown = "interview";

printUnknown(parsedJson);
printUnknown(maybeText);
printUnknown(42);

export {};
