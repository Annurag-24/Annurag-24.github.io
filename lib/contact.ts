import { profile } from "@/content/profile";

/** wa.me link with a short prefilled message. */
export function whatsappUrl(message = "Hi Anurag, I found your portfolio and I'd like to discuss a freelance project.") {
  return `https://wa.me/${profile.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
