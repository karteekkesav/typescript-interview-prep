const inferredNumber = 10;
const inferredString = "TypeScript";
const inferredObject = {
  topic: "Inference",
  difficulty: "medium"
};

const price = 100;
const productName = "Keyboard";
const isAvailable = true;

const statuses = ["success", "error"] as const;
type Status = (typeof statuses)[number];

function printStatus(status: Status): void {
  console.log("Status:", status);
}

const numbers = [1, 2, 3];
const doubled = numbers.map((value) => value * 2);

const products = [
  { id: 1, name: "Keyboard", price: 1200 },
  { id: 2, name: "Mouse", price: 700 },
  { id: 3, name: "Monitor", price: 10000 }
];

const affordableProducts = products.filter((product) => product.price < 2000);
const productNames = products.map((product) => product.name);

function calculateDiscount(priceValue: number, discountPercent: number) {
  return priceValue - (priceValue * discountPercent) / 100;
}

type ApiUser = {
  id: number;
  firstName: string;
  lastName: string;
  isActive: boolean;
};

const users: ApiUser[] = [
  { id: 1, firstName: "Asha", lastName: "Sharma", isActive: true },
  { id: 2, firstName: "Ravi", lastName: "Kumar", isActive: false },
  { id: 3, firstName: "Mira", lastName: "Patel", isActive: true }
];

const activeUsersForUi = users
  .filter((user) => user.isActive)
  .map((user) => ({
    id: user.id,
    fullName: `${user.firstName} ${user.lastName}`
  }));

const appConfig = {
  apiBaseUrl: "https://api.example.com",
  retryCount: 3,
  enableLogging: true
};

const roles = ["admin", "editor", "viewer"] as const;
type Role = (typeof roles)[number];

function canAccessDashboard(role: Role): boolean {
  return role === "admin" || role === "editor";
}

console.log("Number:", inferredNumber);
console.log("String:", inferredString);
console.log("Object:", inferredObject);
console.log("Inferred product values:", price, productName, isAvailable);
console.log("Doubled:", doubled);
console.log("Affordable products:", affordableProducts);
console.log("Product names:", productNames);
console.log("Discounted price:", calculateDiscount(1000, 10));
console.log("Active users for UI:", activeUsersForUi);
console.log("App config retry count:", appConfig.retryCount);
console.log("Can editor access dashboard?", canAccessDashboard("editor"));
printStatus("success");

export {};
