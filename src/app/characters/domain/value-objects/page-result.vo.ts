
export class PageResult<T> {
  private readonly _items: T[];
  private readonly _total: number;

  constructor(items: T[], total: number) {
    if (total < 0) {
      throw new Error("Total cannot be negative");
    }
    if (items.length > total) {
      throw new Error("Items count cannot exceed total");
    }

    this._items = [...items];
    this._total = total;
  }

  get items(): T[] {
    return [...this._items];
  }

  get total(): number {
    return this._total;
  }

  get hasMore(): boolean {
    return this._items.length < this._total;
  }

  get isEmpty(): boolean {
    return this._items.length === 0;
  }

  toPlain(): { items: T[]; total: number } {
    return {
      items: this._items,
      total: this._total,
    };
  }
}

