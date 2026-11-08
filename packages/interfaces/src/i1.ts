import { z } from 'zod';

export const LabelSchema = z.enum([
  'USER',
  'ADDRESS_BOOK',
  'ADDRESS_BOOK_FROM_EXTERNAL',
  'CHAIN_VERIFIED',
  'UNTRUSTED_EXTERNAL',
]);
export type Label = z.infer<typeof LabelSchema>;

export const HandleSchema = z.discriminatedUnion('kind', [
  z.object({
    id: z.string().regex(/^\$addr_\d+$/),
    kind: z.literal('ADDRESS'),
    value: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
    eip55: z.enum(['CHECKSUMMED', 'UNCHECKSUMMED']),
    pasted: z.boolean(),
    label: z.literal('USER'),
  }),
  z.object({
    id: z.string().regex(/^\$ens_\d+$/),
    kind: z.literal('ENS'),
    value: z.string(),
    label: z.literal('USER'),
  }),
  z.object({
    id: z.string().regex(/^\$amt_\d+$/),
    kind: z.literal('AMOUNT'),
    raw: z.string(),
    decimal: z.string(),
    unit: z.string().optional(),
    label: z.literal('USER'),
  }),
  z.object({
    id: z.string().regex(/^\$hash_\d+$/),
    kind: z.literal('TX_HASH'),
    value: z.string().regex(/^0x[a-fA-F0-9]{64}$/),
    label: z.literal('USER'),
  }),
  z.object({
    id: z.string().regex(/^\$contact_\d+$/),
    kind: z.literal('CONTACT'),
    contact_id: z.string(),
    display_label: z.string(),
    label: z.enum(['ADDRESS_BOOK', 'ADDRESS_BOOK_FROM_EXTERNAL']),
  }),
  z.object({
    id: z.string().regex(/^\$doc_\d+$/),
    kind: z.literal('DOC'),
    doc_id: z.string(),
    sha256: z.string(),
    origin: z.enum(['UPLOAD', 'PASTED', 'URL']),
    label: z.literal('UNTRUSTED_EXTERNAL'),
  }),
]);
export type Handle = z.infer<typeof HandleSchema>;

export const FlagSchema = z.enum([
  'ZERO_WIDTH_REMOVED',
  'BIDI_REMOVED',
  'TAG_CHARS_REMOVED',
  'VARIATION_SELECTORS_REMOVED',
  'MIXED_SCRIPT',
  'NON_ASCII_DIGIT',
  'SUPERSCRIPT_OR_FRACTION',
  'LOOKALIKE_PUNCTUATION',
  'AMBIGUOUS_NUMBER',
  'BAD_CHECKSUM_ADDRESS',
  'ENS_INVALID',
  'PASTE_QUARANTINED',
  'PARTIAL_SEED_REDACTED',
  'XPUB_REDACTED',
  'HEX32_PENDING',
  'CROSS_TURN_SECRET',
  'HANDLE_TOKEN_NEUTRALISED',
]);
export type IntakeFlag = z.infer<typeof FlagSchema>;

export const SanitizedIntakeSchema = z.object({
  version: z.literal('I1.v2'),
  request_id: z.string(),
  turn: z.number().int().nonnegative(),
  text: z.string(),
  handles: z.array(HandleSchema),
  blocked: z
    .object({
      kind: z.enum(['BIP39', 'PRIVATE_KEY', 'XPRV', 'KEYSTORE', 'REGISTRY_SECRET']),
      count: z.number().int().positive(),
    })
    .optional(),
  pending_questions: z.array(
    z.object({
      kind: z.literal('IS_THIS_A_TX_HASH'),
      ref: z.string().regex(/^hex32:[a-fA-F0-9]{64}$/),
      placeholder: z.string().regex(/^\[PENDING_HEX32_\d+\]$/),
    })
  ),
  flags: z.array(FlagSchema),
});
export type SanitizedIntake = z.infer<typeof SanitizedIntakeSchema>;

