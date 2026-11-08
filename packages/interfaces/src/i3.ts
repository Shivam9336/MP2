import { z } from 'zod';

export const RoleSchema = z.enum([
  'PAYEE',
  'AMOUNT_DUE',
  'SUBTOTAL',
  'TAX',
  'TOKEN',
  'CHAIN',
  'VENDOR_NAME',
]);
export type Role = z.infer<typeof RoleSchema>;

export const CandidateKindSchema = z.enum([
  'ADDRESS',
  'ENS',
  'AMOUNT',
  'EIP681',
  'CHAIN',
  'TOKEN_SYMBOL',
  'LINE',
]);
export type CandidateKind = z.infer<typeof CandidateKindSchema>;

export const CandidateFlagSchema = z.enum([
  'BAD_CHECKSUM',
  'UNCHECKSUMMED',
  'AMBIGUOUS_NUMBER',
  'USD_NOT_TOKEN',
  'USER_OWN_ADDRESS',
  'TOKEN_CONTRACT',
  'LOOKALIKE_OF_KNOWN',
  'ENS_INVALID',
  'NON_ASCII_DIGIT',
]);
export type CandidateFlag = z.infer<typeof CandidateFlagSchema>;

export const CandidateSchema = z.object({
  id: z.string(),
  kind: CandidateKindSchema,
  raw: z.string(),
  normalized: z.string(),
  block_id: z.string(),
  span: z.tuple([z.number(), z.number()]),
  visible: z.boolean(),
  hidden_reasons: z.array(z.string()),
  flags: z.array(CandidateFlagSchema),
  keyword: z.string().optional(),
});
export type Candidate = z.infer<typeof CandidateSchema>;

export const ReaderRuleSchema = z.enum([
  'P1_HIDDEN_ONLY',
  'P2_MULTI_PAYEE',
  'P2_NONE',
  'P3_AMOUNT_CONFLICT',
  'P4_EIP681_MISMATCH',
  'P5_VENDOR_MISMATCH',
  'P6_DOC_TOKEN_IGNORED',
  'P6_USD',
  'P6_CHAIN',
]);
export type ReaderRule = z.infer<typeof ReaderRuleSchema>;

export const QuarantinedExtractionSchema = z.object({
  version: z.literal('I3.v2'),
  doc_id: z.string(),
  doc_sha256: z.string(),
  origin: z.enum(['UPLOAD', 'PASTED', 'URL']),
  requested_roles: z.array(RoleSchema),
  candidates: z.array(CandidateSchema),
  llm: z.object({
    called: z.boolean(),
    labels: z.array(
      z.object({
        candidate_id: z.string(),
        role: RoleSchema,
        confidence: z.enum(['high', 'low']),
      })
    ),
    none_found: z.array(RoleSchema),
  }),
  resolved: z.record(
    RoleSchema,
    z.object({
      candidate_id: z.string(),
      value: z.string(),
      corroboration: z.array(
        z.enum(['EIP681', 'ARITHMETIC', 'ADDRESS_BOOK_MATCH', 'KEYWORD'])
      ),
    })
  ),
  rules_fired: z.array(ReaderRuleSchema),
  status: z.enum(['OK', 'CLARIFY', 'NONE_FOUND', 'BLOCK']),
  clarify: z
    .object({
      role: RoleSchema,
      options: z.array(z.string()),
    })
    .optional(),
  doc_flags: z.array(z.string()),
});
export type QuarantinedExtraction = z.infer<typeof QuarantinedExtractionSchema>;

