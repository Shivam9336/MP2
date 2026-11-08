import { z } from 'zod';

export const IntentModeSchema = z.enum(['EXPLAIN', 'CLARIFY', 'PREPARE', 'EXECUTE']);
export type IntentMode = z.infer<typeof IntentModeSchema>;

export const IntentActionSchema = z.enum([
  'TRANSFER_NATIVE',
  'TRANSFER_ERC20',
  'APPROVE',
  'REVOKE_APPROVAL',
  'GRANT_PERMISSION',
  'REVOKE_PERMISSION',
  'EXPLAIN_TX',
  'EXPLAIN_SIGNATURE',
  'NONE',
]);
export type IntentAction = z.infer<typeof IntentActionSchema>;

export const RecipientSlotSchema = z.object({
  kind: z.enum(['handle', 'doc_role']),
  value: z.string(), // e.g., "$contact_1", "$addr_2", "$ens_1", "$doc_1.PAYEE"
});

export const AmountSlotSchema = z.object({
  kind: z.enum(['handle', 'doc_role', 'literal']),
  value: z.string(), // e.g., "$amt_1", "$doc_1.AMOUNT_DUE", "fifty"
});

export const AssetSlotSchema = z.object({
  kind: z.enum(['symbol', 'doc_role']),
  value: z.string(), // e.g., "USDC", "ETH", "$doc_1.TOKEN"
});

export const IntentIRSchema = z.object({
  _slot_verification: z.string().max(200).optional(),
  mode: IntentModeSchema,
  action: IntentActionSchema,
  slots: z.object({
    recipient: RecipientSlotSchema.nullable().default(null),
    amount: AmountSlotSchema.nullable().default(null),
    asset: AssetSlotSchema.nullable().default(null),
    chain: z.string(),
    spender: RecipientSlotSchema.nullable().default(null),
    limit: z
      .object({
        amount: z.string().nullable(),
        period: z.string().nullable(),
      })
      .nullable()
      .default(null),
    expiry: z.string().nullable().default(null),
    subject: z.string().nullable().default(null),
  }),
  ambiguity_flags: z.array(z.string()),
  clarification_question: z.string().nullable().default(null),
});
export type IntentIR = z.infer<typeof IntentIRSchema>;

