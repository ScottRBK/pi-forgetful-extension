import type { ForgetfulFieldLimits } from "./contracts.ts";

/** Record types that capture writes. Other published types are not shown to the model. */
const CAPTURE_TYPES = ["memory", "entity", "entity_relationship", "document", "code_artifact"];

/**
 * Prompt text that states Forgetful's own published limits. Forgetful remains the validator;
 * without published limits the model gets no numbers.
 */
export function fieldLimitGuidance(limits: ForgetfulFieldLimits | undefined): string {
  const groups = CAPTURE_TYPES.flatMap((type) => {
    const fields = Object.entries(limits?.[type] ?? {}).flatMap(([field, bound]) => {
      if (bound.max_length !== undefined) return [`${field} ${bound.max_length}`];
      return bound.max_items !== undefined ? [`${field} ${bound.max_items} items`] : [];
    });
    return fields.length ? [`${type}: ${fields.join(", ")}`] : [];
  });
  if (!groups.length) return "";
  const content = limits?.memory?.content?.max_length;
  const low = Math.floor((content ?? 0) * 0.8);
  const high = Math.floor((content ?? 0) * 0.9);
  // A target is useful only when it is a real range below the limit.
  const target = low < high ? ` Write memory content of at most ${content} characters; ` +
    `aim for ${low}-${high}, or shorter when sufficient.` : "";
  return ` Forgetful field limits, in characters unless items: ${groups.join("; ")}. ` +
    `Forgetful rejects the whole write when any field is over its limit.${target}`;
}

/**
 * Adds `content_length` to a memory or candidate the model reads. The model cannot count
 * characters; it needs each length to judge whether a merge fits. Forgetful counts code points.
 */
export function withContentLength<T extends object>(record: T): T & { content_length?: number } {
  const content = (record as { content?: unknown }).content;
  return typeof content === "string" ? { ...record, content_length: [...content].length } : record;
}
