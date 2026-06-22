enum OrderStatus {
  Pending = "PENDING",
  Paid = "PAID",
  Shipped = "SHIPPED",
  Cancelled = "CANCELLED"
}

type PaymentStatus = "pending" | "success" | "failed";

function describeOrder(status: OrderStatus): string {
  switch (status) {
    case OrderStatus.Pending:
      return "Order is waiting for payment.";
    case OrderStatus.Paid:
      return "Order has been paid.";
    case OrderStatus.Shipped:
      return "Order is on the way.";
    case OrderStatus.Cancelled:
      return "Order was cancelled.";
  }
}

function canRetryPayment(status: PaymentStatus): boolean {
  return status === "failed";
}

console.log(describeOrder(OrderStatus.Paid));
console.log("Can retry payment?", canRetryPayment("failed"));

export {};
