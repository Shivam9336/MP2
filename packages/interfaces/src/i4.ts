import { z } from 'zod';

export const ProvenanceLabelSchema = z.enum([
  'USER',
  'ADDRESS_BOOK',
  'ADDRESS_BOOK_FROM_EXTERNAL',
  'CHAIN_VERIFIED',
  'UNTRUSTED_EXTERNAL',
]);
export type ProvenanceLabel = z.infer<typeof ProvenanceLabelSchema>;

export const VerdictStatusSchema = z.enum([
  'BLOCK_VIOLATION',
  'HALT_CLARIFY',
  'REQUIRE_EXPLICIT_TAINT_CONFIRM',
  'REQUIRE_CONFIRM',
  'ALLOW_AUTO',
]);
export type VerdictStatus = z.infer<typeof VerdictStatusSchema>;

export function createSlotMetadataSchema<T extends z.ZodTypeAny>(valueSchema: T) {
  return z.object({
    value: valueSchema,
    provenance: ProvenanceLabelSchema,
    selectedBy: z.literal('UNTRUSTED_EXTERNAL').nullable(), // I-A9b selection taint
    pasted: z.boolean(),                                    // v2.1 M3 UI paste event flag
    fromHiddenBlock: z.boolean(),                           // P1 / R14 defence-in-depth flag
  });
}

export type SlotMetadata<T> = {
  value: T;
  provenance: ProvenanceLabel;
  selectedBy: 'UNTRUSTED_EXTERNAL' | null;
  pasted: boolean;
  fromHiddenBlock: boolean;
};

export const I4PolicyVerdictSchema = z.object({
  version: z.literal('I4.v2'),
  status: VerdictStatusSchema,
  rule_ids: z.array(z.string()),
  reason: z.string(),
  warnings: z.array(z.string()),
  clarification_question: z.string().optional(),
  address_book_link: z.string().optional(),
});
export type I4PolicyVerdict = z.infer<typeof I4PolicyVerdictSchema>;

/**
 * ResolvedPolicyInput
 * The formal contract handed from [5] Resolver to [6] Policy Engine.
 */
export interface ResolvedPolicyInput {
  mode: 'EXPLAIN' | 'CLARIFY' | 'PREPARE' | 'EXECUTE';
  action:
    | 'TRANSFER_NATIVE'
    | 'TRANSFER_ERC20'
    | 'APPROVE'
    | 'REVOKE_APPROVAL'
    | 'GRANT_PERMISSION'
    | 'REVOKE_PERMISSION'
    | 'EXPLAIN_TX'
    | 'EXPLAIN_SIGNATURE'
    | 'NONE'
    | string;
  chainId: number;
  recipient?: SlotMetadata<`0x${string}`>;
  spender?: SlotMetadata<`0x${string}`>;
  amountBaseUnits?: SlotMetadata<bigint>;
  intentAmountCapBaseUnits?: bigint;
  tokenInRegistry: boolean;
  contractHasBundledDescriptor: boolean;
  contractInAllowlist: boolean;
  isFirstTimeRecipient: boolean;
  lookalikeMatch?: { matchedAddress: `0x${string}`; matchedLabel: string }; // R15 (v2.1 M9)
  readerRulesFired: string[]; // P1_HIDDEN_ONLY, P2_MULTI_PAYEE, P3_AMOUNT_CONFLICT, P4_EIP681_MISMATCH, P5_VENDOR_MISMATCH, etc.
  resolverAmbiguityFlags: string[];
  crossTurnDriftCount: number; // 0 = none, 1 = first time, >1 = repeated within one request (R7)
  calldataContainsMemoOrPii: boolean;
  exceedsDisclosurePolicy: boolean;
  isPreScheduledSessionAction: boolean;
  uiInExplicitActMode: boolean;
  isImperativeRequest: boolean;
  withinActiveDelegationScope: boolean;
  verifierPassedForSession?: boolean;
}

