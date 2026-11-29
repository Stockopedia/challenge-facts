export interface OperatorStrategy {
  readonly operator: string;

  execute(left: number, right: number): number;
}
