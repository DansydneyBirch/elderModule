export class SchemaLimitsBuffer<T> {
    private readonly items: T[] = [];
    constructor(private readonly maxSize = 256) {}

  push(item: T): number {
        if (this.items.length >= this.maxSize) this.items.shift();
        this.items.push(item);
        return this.items.length;
  }

  values(): T[] {
        return [...this.items];
  }
}
