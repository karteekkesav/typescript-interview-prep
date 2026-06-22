const firstName: string = "Asha";
const lastName = "Sharma";
const fullName = `${firstName} ${lastName}`;

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type Status = "success" | "error" | "loading";
type Id = string | number;

function request(method: HttpMethod, path: string): string {
  return `${method} ${path}`;
}

function printStatus(status: Status): void {
  console.log("Status:", status);
}

function printId(id: Id): void {
  console.log("Id:", id);
}

function formatId(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }

  return id.toFixed(0);
}

function normalizeName(value: string | undefined): string {
  return value?.trim().toLowerCase() ?? "anonymous";
}

console.log("Full name:", fullName);
console.log("Request:", request("GET", "/users"));
console.log("Create request:", request("POST", "/users"));
printStatus("success");
printStatus("loading");
printId(101);
printId("user-101");
console.log("Formatted string id:", formatId("user-101"));
console.log("Formatted number id:", formatId(101));
console.log("Normalized:", normalizeName("  TypeScript  "));
console.log("Fallback:", normalizeName(undefined));

export {};
