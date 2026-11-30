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
  const { low, high } = targetRange(content ?? 0);
  // A target is useful only when it is a real range below the limit.
  const target = low < high ? ` Write memory content of at most ${content} characters; ` +
    `aim for ${low}-${high}, or shorter when sufficient.` : "";
  return ` Forgetful field limits, in characters unless items: ${groups.join("; ")}. ` +
    `Forgetful rejects the whole write when any field is over its limit.${target}`;
}

function targetRange(content: number): { low: number; high: number } {
  return { low: Math.floor(content * 0.8), high: Math.floor(content * 0.9) };
}

/**
 * Decision text: the model adds the given lengths before it merges. A model cannot count
 * characters, but it can add numbers. Without a published content limit there is no text.
 */
export function mergeFitRule(limits: ForgetfulFieldLimits | undefined): string {
  const content = limits?.memory?.content?.max_length;
  if (content === undefined) return "";
  const { low, high } = targetRange(content);
  const add = content - low;
  // The example is over the limit only when the target range is real.
  const example = low < high ? ` Example: the uv dependency policy has content_length ${high} ` +
    `and its minimum-version guard has ${add}; ${high} + ${add} = ${high + add} is over ` +
    `${content} and the guard repeats nothing, so create.` : "";
  return ` Length check before every merge: add the content_length of each selected memory and ` +
    `of the candidate. A sum of at most ${content} can fit. With a sum over ${content}, merge ` +
    `only if repeated or replaced text clearly covers the excess. If not, choose create, also ` +
    `for the same subject: the selected memories stay unchanged and the candidate becomes a ` +
    `separate memory.${example}`;
}

/** Composition text: a merge over the content limit is rewritten, not joined. */
export function composeFitRule(limits: ForgetfulFieldLimits | undefined): string {
  const content = limits?.memory?.content?.max_length;
  return content === undefined ? "" : ` When these values add up to more than ${content}, ` +
    `do not join the texts: rewrite the whole memory to fit.`;
}

/** Extraction text: each candidate fits the content limit by itself. */
export function candidateFitRule(limits: ForgetfulFieldLimits | undefined): string {
  return limits?.memory?.content?.max_length === undefined ? "" :
    " Each candidate must fit the memory content limit by itself. If one would be longer, " +
    "split it into separate self-contained candidates, one concept each.";
}

/**
 * Adds `content_length` to a memory or candidate the model reads. The model cannot count
 * characters; it needs each length to judge whether a merge fits. Forgetful counts code points.
 */
export function withContentLength<T extends object>(record: T): T & { content_length?: number } {
  const content = (record as { content?: unknown }).content;
  return typeof content === "string" ? { ...record, content_length: [...content].length } : record;
}
