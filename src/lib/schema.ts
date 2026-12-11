import { z } from "zod";

export const BilingualTextSchema = z.object({
  en: z.string().min(1),
  hi: z.string().min(1).optional(),
});

export const CasualtyCountSchema = z
  .object({
    exact: z.number().int().nonnegative().optional(),
    min: z.number().int().nonnegative().optional(),
    max: z.number().int().nonnegative().optional(),
    note: BilingualTextSchema.optional(),
  })
  .refine(
    (d) =>
      d.exact !== undefined ||
      (d.min !== undefined && d.max !== undefined && d.max >= d.min),
    { message: "Provide either an exact count or a valid min/max range" }
  );

export const ResponsibilityStatusSchema = z.enum([
  "Court-proven",
  "Claimed",
  "Alleged",
  "Unsolved",
]);

export const AttackTypeSchema = z.enum([
  "Bombing",
  "Armed Assault",
  "Fidayeen / Siege",
  "Hijacking",
  "Multiple / Coordinated",
  "Other",
]);

export const TimelineEventSchema = z.object({
  time: z.string().min(1),
  title: BilingualTextSchema,
  description: BilingualTextSchema,
});

export const PersonPhotoSchema = z.object({
  src: z.string(),
  credit: z.string().min(1),
  licence: z.string().min(1),
  url: z.string().url().optional(),
});

export const HeroSchema = z.object({
  name: BilingualTextSchema,
  role: BilingualTextSchema,
  unit: z.string().optional(),
  honour: BilingualTextSchema.optional(),
  summary: BilingualTextSchema.optional(),
  photo: PersonPhotoSchema.optional(),
  profileUrl: z.string().url().optional(),
});

export const PersonStatusSchema = z.enum([
  "Killed during attack",
  "Convicted",
  "Accused/Under trial",
  "Absconding/Wanted",
  "Acquitted",
]);

export const PersonSchema = z.object({
  name: BilingualTextSchema,
  aliases: z.array(z.string()).default([]),
  role: BilingualTextSchema,
  organisation: BilingualTextSchema.optional(),
  status: PersonStatusSchema,
  outcome: BilingualTextSchema.optional(),
  photo: PersonPhotoSchema.optional(),
  sources: z.array(z.string().min(1)).default([]),
});

export const ImageSchema = z.object({
  src: z.string(),
  alt: BilingualTextSchema,
  caption: BilingualTextSchema,
  credit: z.string().min(1),
  licence: z.string().min(1),
  url: z.string().url().optional(),
});

export const SourceSchema = z.object({
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: z.string().url(),
  accessed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const AttackSchema = z
  .object({
    id: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    title: BilingualTextSchema,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    endDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional(),
    time: z.string().optional(),
    location: z.object({
      exactLocation: BilingualTextSchema.optional(),
      city: BilingualTextSchema,
      state: BilingualTextSchema,
      lat: z.number().min(6).max(38),
      lng: z.number().min(68).max(98),
    }),
    type: AttackTypeSchema,
    summary: BilingualTextSchema,
    background: BilingualTextSchema.optional(),
    timeline: z.array(TimelineEventSchema).default([]),
    casualties: z.object({
      civilians: CasualtyCountSchema.optional(),
      securityPersonnel: CasualtyCountSchema.optional(),
      attackers: CasualtyCountSchema.optional(),
      injured: CasualtyCountSchema.optional(),
      totalVictimsKilled: CasualtyCountSchema.optional(),
      totalKilledNote: BilingualTextSchema.optional(),
    }),
    responsibility: z.object({
      name: BilingualTextSchema,
      status: ResponsibilityStatusSchema,
      details: BilingualTextSchema.optional(),
    }),
    legal: z.object({
      investigation: BilingualTextSchema.optional(),
      trial: BilingualTextSchema.optional(),
      verdict: BilingualTextSchema.optional(),
      appeals: BilingualTextSchema.optional(),
      statusAsOf: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .optional(),
    }),
    heroes: z.array(HeroSchema).default([]),
    people: z.array(PersonSchema).default([]),
    aftermath: BilingualTextSchema.optional(),
    images: z.array(ImageSchema).default([]),
    sources: z.array(SourceSchema),
    lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    verified: z.boolean(),
  })
  .refine((data) => !data.verified || data.sources.length >= 2, {
    message: "Verified entries must have at least 2 real sources",
  });

export type BilingualText = z.infer<typeof BilingualTextSchema>;
export type CasualtyCount = z.infer<typeof CasualtyCountSchema>;
export type ResponsibilityStatus = z.infer<typeof ResponsibilityStatusSchema>;
export type PersonStatus = z.infer<typeof PersonStatusSchema>;
export type Person = z.infer<typeof PersonSchema>;
export type AttackType = z.infer<typeof AttackTypeSchema>;
export type Attack = z.infer<typeof AttackSchema>;
