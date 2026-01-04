export default class HttpException extends Error {
  constructor(
    public override message: string = "Something went wrong",
    public status: number = 500,
  ) {
    super(message);
  }
}
