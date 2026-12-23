import { z } from 'zod';
export const optionsSchema = z
  .object({
    enabled: z.boolean(),
    automatic: z.boolean(),
    failures: z.boolean(),
    card: z.boolean(),
    threshold: z.number().int().min(0).max(100),
    // Zero lets each selected excerpt grow independently. Positive values cap the whole turn.
    budget: z.union([z.literal(0), z.number().int().min(512).max(32000)]),
    limit: z.number().int().min(1).max(16),
    refresh: z.number().int().min(1).max(600),
    excluded: z.array(z.string().min(1).max(300)).max(512),
  })
  .strict();
export type Options = z.infer<typeof optionsSchema>;
export const defaults: Options = {
  enabled: true,
  automatic: true,
  failures: true,
  card: true,
  threshold: 0,
  budget: 0,
  limit: 4,
  refresh: 15,
  excluded: [],
};
const hit = z.object({
  name: z.string(),
  source: z.string(),
  score: z.number().nullable(),
  selected: z.boolean(),
});
const event = z.object({
  at: z.number(),
  reason: z.enum(['prompt', 'failure', 'read', 'search']),
  query: z.string(),
  hits: z.array(hit),
});
export type Lookup = z.infer<typeof event>;
export const liveSchema = z.object({
  visible: z.boolean(),
  active: z.array(event),
  used: z.number(),
  budget: z.number(),
});
export type Live = z.infer<typeof liveSchema>;
export const expertSchema = liveSchema.extend({
  options: optionsSchema,
  revision: z.string(),
  custom: z.boolean(),
  sources: z.array(z.object({ key: z.string(), count: z.number(), locked: z.boolean() })),
  history: z.array(event),
  gaps: z.array(z.object({ name: z.string(), count: z.number(), reason: z.string(), at: z.number() })),
});
export type Snapshot = z.infer<typeof expertSchema>;
export const actionSchema = z.enum(['view', 'reload', 'clear', 'reset', 'save']);
export type Action = z.infer<typeof actionSchema>;
