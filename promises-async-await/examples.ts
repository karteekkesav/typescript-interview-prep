type User = {
  id: number;
  name: string;
};

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function fetchUser(id: number): Promise<User> {
  await delay(100);
  return { id, name: "Asha" };
}

async function fetchOrders(userId: number): Promise<string[]> {
  await delay(100);
  return [`order-${userId}-1`, `order-${userId}-2`];
}

async function main(): Promise<void> {
  try {
    const [user, orders] = await Promise.all([fetchUser(1), fetchOrders(1)]);

    console.log("User:", user);
    console.log("Orders:", orders);

    const settled = await Promise.allSettled([fetchUser(2), Promise.reject(new Error("Network error"))]);
    console.log("Settled results:", settled);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Failed:", message);
  }
}

void main();

export {};
