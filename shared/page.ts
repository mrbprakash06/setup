export default class Page<T> {
  constructor(
    public data: T,
    public pagination: {
      limit: number;
      page: number;
      total: number;
    },
  ) {}
}
