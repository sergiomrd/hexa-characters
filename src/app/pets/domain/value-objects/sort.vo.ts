
export class Sort {
  private readonly _by: string;

  constructor(by: string) {
    if (!by || by.trim().length === 0) {
      throw new Error("Sort field cannot be empty");
    }

    this._by = by.trim();
  }

  get by(): string {
    return this._by;
  }

  equals(other: Sort): boolean {
    return this._by === other._by;
  }

  toPlain(): { by: string } {
    return {
      by: this._by,
    };
  }

  static fromPlain(plain: { by: string }): Sort {
    return new Sort(plain.by);
  }

  static none(): null {
    return null;
  }
}

