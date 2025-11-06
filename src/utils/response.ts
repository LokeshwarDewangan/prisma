export class ApiResponse<T = any> {
  public statusCode: number;
  public data: T;
  public message: string;
  public success: boolean;

  constructor(statusCode: number, data: T, message: string = 'Success') {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }
}

export class ApiError extends Error {
  public statusCode: number;
  public data: unknown; // or any type you expect
  constructor(statusCode: number, data: unknown = null, message: string) {
    super(message);
    this.name = "ApiError"; // helpful for debugging
    this.statusCode = statusCode;
    this.data = data;

    // Fix prototype chain (important for instanceof to work properly)
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
