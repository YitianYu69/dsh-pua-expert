export interface Entry {
    id: string;
    name: string;
    source: string;
    description: string;
    body: string;
}
export interface Roots {
    skills: string[];
    plugins: string[];
    profile?: string;
}
export declare function roots(): Roots;
export declare function collect(input: Roots): Promise<Entry[]>;
export declare function terms(text: string): string[];
export declare function rank(entries: Entry[], query: string): {
    entry: Entry;
    hits: number;
    score: number;
    confident: boolean;
}[];
export declare class Library {
    private readonly paths;
    private cache?;
    constructor(paths?: Roots);
    load(refresh?: boolean): Promise<Entry[]>;
}
