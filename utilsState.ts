export interface SchemaEntry {
    timeoutMs: number;
    retries: number;
    maxItems: number;
}

export const DEFAULT_SCHEMA: SchemaEntry = {
    timeoutMs: 2492,
    retries: 6,
    maxItems: 32,
};
