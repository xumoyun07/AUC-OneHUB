import { z } from "zod";
import {
  apiJson,
  checkRateLimit,
  createReferenceId,
  parseBoundedJson,
  validateSameOriginAndType,
} from "@/src/lib/api-guard";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  message: z.string().trim().min(5).max(2000),
  pdpaAccepted: z.literal(true),
  websiteTrap: z.string().max(0).optional().default(""),
});

export async function POST(request: Request) {
  const originError = validateSameOriginAndType(request);
  if (originError) return originError;

  const rateError = checkRateLimit(request, "contact");
  if (rateError) return rateError;

  const { data: body, errorResponse } = await parseBoundedJson(request);
  if (errorResponse) return errorResponse;

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return apiJson(
      {
        error:
          "Please enter a valid name, email, message, and accept PDPA consent.",
      },
      400
    );
  }

  const referenceId = createReferenceId("AUC-MSG");

  console.log(
    JSON.stringify({
      event: "public_enquiry_submitted",
      referenceId,
      timestamp: new Date().toISOString(),
    })
  );

  return apiJson({ ok: true, referenceId }, 201);
}
