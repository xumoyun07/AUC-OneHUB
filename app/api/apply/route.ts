import { z } from "zod";
import {
  apiJson,
  checkRateLimit,
  createReferenceId,
  parseBoundedJson,
  validateSameOriginAndType,
} from "@/src/lib/api-guard";
import { getProgrammeBySlug } from "@/src/lib/data";

const applySchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(6).max(32),
  applicantType: z.enum(["local", "international"]),
  programmeSlug: z.string().trim().min(2).max(150),
  intake: z.string().trim().min(3).max(50),
  notes: z.string().trim().max(1500).optional().default(""),
  pdpaAccepted: z.literal(true),
  websiteTrap: z.string().max(0).optional().default(""),
});

export async function POST(request: Request) {
  const originError = validateSameOriginAndType(request);
  if (originError) return originError;

  const rateError = checkRateLimit(request, "apply");
  if (rateError) return rateError;

  const { data: body, errorResponse } = await parseBoundedJson(request);
  if (errorResponse) return errorResponse;

  const parsed = applySchema.safeParse(body);
  if (!parsed.success) {
    return apiJson(
      {
        error:
          "Invalid application details. Please review required fields and PDPA consent.",
      },
      400
    );
  }

  const programme = getProgrammeBySlug(parsed.data.programmeSlug);
  if (!programme) {
    return apiJson(
      { error: "Selected programme could not be verified." },
      400
    );
  }

  const referenceId = createReferenceId("AUC-APP");

  // Structured telemetry without PII for PDPA 2010 compliance
  console.log(
    JSON.stringify({
      event: "public_application_submitted",
      referenceId,
      applicantType: parsed.data.applicantType,
      programmeSlug: programme.slug,
      intake: parsed.data.intake,
      timestamp: new Date().toISOString(),
    })
  );

  return apiJson({ ok: true, referenceId }, 201);
}
