import { z } from 'zod';

export const SimulatedBundleSchema = z.object({
  version: z.literal('I5.v2'),
  calls: z.array(
    z.object({
      to: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
      value: z.string(), // BigInt serialized as decimal string
      data: z.string().regex(/^0x([a-fA-F0-9]{2})*$/),
    })
  ),
  decoded_fields: z.record(z.string(), z.any()),
  state_diff: z.record(z.string(), z.any()),
  events: z.array(z.record(z.string(), z.any())),
  assertion_spec: z.record(z.string(), z.any()),
  public_disclosure_list: z.array(z.string()),
  approval_digest: z.string().regex(/^0x[a-fA-F0-9]{64}$/),
  cast_decode_match: z.boolean(),
  atomic_capability: z.enum(['supported', 'ready', 'unsupported']),
  risk_flags: z.array(z.string()),
  simulation_mode: z.enum(['fork', 'local']),
});
export type SimulatedBundle = z.infer<typeof SimulatedBundleSchema>;

