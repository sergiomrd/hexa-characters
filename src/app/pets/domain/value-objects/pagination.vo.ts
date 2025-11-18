
export class Pagination {
  private readonly _page: number;
  private readonly _size: number;

  constructor(page: number, size: number) {
    if (page < 1) {
      throw new Error("Page must be greater than 0");
    }
    if (size < 1) {
      throw new Error("Size must be greater than 0");
    }
    if (size > 100) {
      throw new Error("Size cannot exceed 100");
    }

    this._page = page;
    this._size = size;
  }

  get page(): number {
    return this._page;
  }

  get size(): number {
    return this._size;
  }

  get offset(): number {
    return (this._page - 1) * this._size;
  }

  next(): Pagination {
    return new Pagination(this._page + 1, this._size);
  }

  previous(): Pagination {
    if (this._page <= 1) {
      return this;
    }
    return new Pagination(this._page - 1, this._size);
  }

  equals(other: Pagination): boolean {
    return this._page === other._page && this._size === other._size;
  }

  toPlain(): { page: number; size: number } {
    return {
      page: this._page,
      size: this._size,
    };
  }

  static fromPlain(plain: { page: number; size: number }): Pagination {
    return new Pagination(plain.page, plain.size);
  }
}

