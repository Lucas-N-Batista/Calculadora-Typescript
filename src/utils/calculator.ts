import { Operation } from "../types/calculator";

type CalculateParams = {
  previous: number;
  current: number;
  operation: Exclude<Operation, null>;
};

export function calculate({
  previous,
  current,
  operation,
}: CalculateParams): number {
  switch (operation) {
    case "+":
      return previous + current;
    case "-":
      return previous - current;
    case "×":
      return previous * current;
    case "÷":
      if (current === 0) {
        throw new Error("Divisão por zero");
      }
      return previous / current;
    default:
      return current;
  }
}