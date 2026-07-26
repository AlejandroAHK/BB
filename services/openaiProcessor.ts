import type { IndustryType, ProcessedRequest } from "@/types";

/**
 * Future server-only OpenAI adapter.
 *
 * The MVP intentionally uses services/aiProcessor.ts. When real AI is enabled,
 * this module should:
 * 1. Read OPENAI_API_KEY only on the server.
 * 2. Request a strict structured JSON response.
 * 3. Validate the response against the ProcessedRequest shape.
 * 4. Return the same contract used by the mock processor.
 *
 * No secret is ever passed to a client component.
 */

export function isOpenAIConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY);
}

export function validateProcessedRequest(
  value: unknown,
): value is ProcessedRequest {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<ProcessedRequest>;
  return Boolean(
    candidate.id &&
      candidate.industry &&
      candidate.requestType &&
      candidate.originalMessage &&
      candidate.extractedData &&
      Array.isArray(candidate.missingFields) &&
      candidate.suggestedCustomerReply &&
      typeof candidate.confidenceScore === "number",
  );
}

export async function processRequestWithOpenAI(
  _industry: IndustryType,
  _message: string,
): Promise<ProcessedRequest> {
  void _industry;
  void _message;
  if (typeof window !== "undefined") {
    throw new Error("OpenAI processing must only run on the server.");
  }
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  // Future integration point:
  // const response = await openai.responses.create({
  //   model: "your-approved-model",
  //   input: buildPrompt(_industry, _message),
  //   text: { format: processedRequestJsonSchema },
  // });
  // const parsed = JSON.parse(response.output_text);
  // if (!validateProcessedRequest(parsed)) throw new Error("Invalid AI output");
  // return parsed;

  throw new Error("Real OpenAI processing is not enabled in this demo.");
}
