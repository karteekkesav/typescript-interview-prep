function identity<T>(value: T): T {
  return value;
}

function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

type ApiResponse<T> = {
  data: T;
  statusCode: number;
};

const userResponse: ApiResponse<{ id: number; name: string }> = {
  data: { id: 1, name: "Asha" },
  statusCode: 200
};

console.log("Identity string:", identity("TypeScript"));
console.log("Identity number:", identity(100));
console.log("Length:", getLength(["a", "b", "c"]));
console.log("Name:", getValue(userResponse.data, "name"));
console.log("Response:", userResponse);

export {};
