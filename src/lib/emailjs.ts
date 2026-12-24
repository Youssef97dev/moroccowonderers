import emailjs from "@emailjs/browser";
import { siteConfig } from "@/data/site";

export interface InquiryEmailPayload {
  from_name: string;
  from_email: string;
  experience: string;
  preferred_date: string;
  guests: string;
  estimated_price?: string;
  inquiry_type: string;
  message: string;
  full_summary: string;
}

const PLACEHOLDER_PREFIX = "your_";

export function getEmailJsConfig() {
  const serviceId = (process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "").trim();
  const templateId = (process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "").trim();
  const publicKey = (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "").trim();

  const isValid = (value: string) =>
    value.length > 0 && !value.toLowerCase().startsWith(PLACEHOLDER_PREFIX);

  return {
    serviceId,
    templateId,
    publicKey,
    isConfigured:
      isValid(serviceId) && isValid(templateId) && isValid(publicKey),
  };
}

export async function sendInquiryEmail(
  payload: InquiryEmailPayload
): Promise<void> {
  const { serviceId, templateId, publicKey, isConfigured } = getEmailJsConfig();

  if (!isConfigured) {
    throw new Error(
      "EmailJS is not configured yet. Add your EmailJS Service ID, Template ID, and Public Key to .env.local, or use WhatsApp / direct email below."
    );
  }

  const templateParams = {
    from_name: payload.from_name,
    from_email: payload.from_email,
    reply_to: payload.from_email,
    to_email: siteConfig.email,
    experience: payload.experience,
    preferred_date: payload.preferred_date || "Flexible",
    guests: payload.guests,
    estimated_price: payload.estimated_price || "Custom Quote",
    inquiry_type: payload.inquiry_type,
    message: payload.message || "No additional notes provided.",
    full_summary: payload.full_summary,
  };

  await emailjs.send(serviceId, templateId, templateParams, {
    publicKey,
  });
}
