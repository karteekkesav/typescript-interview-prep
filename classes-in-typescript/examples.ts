interface Payable {
  calculatePay(): number;
}

abstract class Employee implements Payable {
  protected constructor(public readonly name: string) {}

  abstract calculatePay(): number;

  describe(): string {
    return `${this.name} earns ${this.calculatePay()}`;
  }
}

class FullTimeEmployee extends Employee {
  constructor(name: string, private readonly monthlySalary: number) {
    super(name);
  }

  calculatePay(): number {
    return this.monthlySalary;
  }
}

const employee = new FullTimeEmployee("Asha", 120000);

console.log(employee.describe());

export {};
