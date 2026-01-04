import Page from "./page";

export default class HttpResponse {
  public pagination?: {
    limit: number;
    page: number;
    total: number;
  } = undefined;
  constructor(
    public success: boolean,
    public message: string,
    public data: unknown = undefined,
  ) {
    if (data instanceof Page) {
      this.pagination = data.pagination;
      this.data = data.data;
    }
  }
}
