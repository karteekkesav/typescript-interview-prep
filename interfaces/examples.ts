interface User {
  id: number;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}

interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`[log] ${message}`);
  }
}

function printAdmin(admin: Admin, logger: Logger): void {
  logger.log(`${admin.name} has ${admin.permissions.length} permissions.`);
}

const admin: Admin = {
  id: 1,
  name: "Asha",
  permissions: ["read", "write"]
};

printAdmin(admin, new ConsoleLogger());

export {};
