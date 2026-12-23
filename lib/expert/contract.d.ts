import { z } from 'zod';
export declare const optionsSchema: z.ZodObject<{
    enabled: z.ZodBoolean;
    automatic: z.ZodBoolean;
    failures: z.ZodBoolean;
    card: z.ZodBoolean;
    threshold: z.ZodNumber;
    budget: z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodNumber]>;
    limit: z.ZodNumber;
    refresh: z.ZodNumber;
    excluded: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
export type Options = z.infer<typeof optionsSchema>;
export declare const defaults: Options;
declare const event: z.ZodObject<{
    at: z.ZodNumber;
    reason: z.ZodEnum<{
        search: "search";
        prompt: "prompt";
        failure: "failure";
        read: "read";
    }>;
    query: z.ZodString;
    hits: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        source: z.ZodString;
        score: z.ZodNullable<z.ZodNumber>;
        selected: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type Lookup = z.infer<typeof event>;
export declare const liveSchema: z.ZodObject<{
    visible: z.ZodBoolean;
    active: z.ZodArray<z.ZodObject<{
        at: z.ZodNumber;
        reason: z.ZodEnum<{
            search: "search";
            prompt: "prompt";
            failure: "failure";
            read: "read";
        }>;
        query: z.ZodString;
        hits: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            source: z.ZodString;
            score: z.ZodNullable<z.ZodNumber>;
            selected: z.ZodBoolean;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    used: z.ZodNumber;
    budget: z.ZodNumber;
}, z.core.$strip>;
export type Live = z.infer<typeof liveSchema>;
export declare const expertSchema: z.ZodObject<{
    visible: z.ZodBoolean;
    active: z.ZodArray<z.ZodObject<{
        at: z.ZodNumber;
        reason: z.ZodEnum<{
            search: "search";
            prompt: "prompt";
            failure: "failure";
            read: "read";
        }>;
        query: z.ZodString;
        hits: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            source: z.ZodString;
            score: z.ZodNullable<z.ZodNumber>;
            selected: z.ZodBoolean;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    used: z.ZodNumber;
    budget: z.ZodNumber;
    options: z.ZodObject<{
        enabled: z.ZodBoolean;
        automatic: z.ZodBoolean;
        failures: z.ZodBoolean;
        card: z.ZodBoolean;
        threshold: z.ZodNumber;
        budget: z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodNumber]>;
        limit: z.ZodNumber;
        refresh: z.ZodNumber;
        excluded: z.ZodArray<z.ZodString>;
    }, z.core.$strict>;
    revision: z.ZodString;
    custom: z.ZodBoolean;
    sources: z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        count: z.ZodNumber;
        locked: z.ZodBoolean;
    }, z.core.$strip>>;
    history: z.ZodArray<z.ZodObject<{
        at: z.ZodNumber;
        reason: z.ZodEnum<{
            search: "search";
            prompt: "prompt";
            failure: "failure";
            read: "read";
        }>;
        query: z.ZodString;
        hits: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            source: z.ZodString;
            score: z.ZodNullable<z.ZodNumber>;
            selected: z.ZodBoolean;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    gaps: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        count: z.ZodNumber;
        reason: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type Snapshot = z.infer<typeof expertSchema>;
export declare const actionSchema: z.ZodEnum<{
    view: "view";
    reload: "reload";
    clear: "clear";
    reset: "reset";
    save: "save";
}>;
export type Action = z.infer<typeof actionSchema>;
export {};
