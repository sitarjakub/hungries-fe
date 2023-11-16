export class HTTPError extends Error {
  public error: string
  public statusCode: number
  constructor(message: string, error: string, statusCode: number) {
    super(message)
    this.message = message
    this.error = error
    this.statusCode = statusCode
  }
}
