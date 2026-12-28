export class AppError extends Error {
  public readonly status: number;
  constructor(status: number, message: string) {
    super(message); // vem do error
    this.status = status;
    this.name = "AppError";
    Object.setPrototypeOf(this, AppError.prototype);
  }
}
