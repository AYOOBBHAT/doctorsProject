import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type WhatsAppFloatingButtonProps = {
  contact: PublicContactDetails;
};

function toWhatsAppNumber(phoneTel: string): string {
  return phoneTel.replace(/\D/g, "");
}

/**
 * Fixed WhatsApp click-to-chat control for the verified clinic number.
 */
export function WhatsAppFloatingButton({
  contact,
}: WhatsAppFloatingButtonProps) {
  if (!contact.whatsappEnabled) return null;

  const number = toWhatsAppNumber(contact.phoneTel);
  if (!number) return null;

  const message = encodeURIComponent(
    `Hello ${contact.siteName}, I would like to enquire about an appointment.`,
  );
  const href = `https://wa.me/${number}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${contact.siteName}`}
      className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white shadow-[0_10px_30px_rgba(16,28,44,0.28)] transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:scale-100 md:right-6 md:bottom-6"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7"
        aria-hidden
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M19.11 17.34c-.28-.14-1.64-.81-1.9-.9-.25-.1-.44-.14-.62.14-.18.27-.71.9-.87 1.08-.16.18-.32.2-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.73-1.38-1.64-1.54-1.92-.16-.27-.02-.42.12-.55.13-.13.28-.32.42-.48.14-.16.18-.27.28-.45.09-.18.05-.34-.02-.48-.07-.14-.62-1.5-.85-2.05-.22-.53-.45-.46-.62-.47h-.53c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.3s.99 2.66 1.12 2.84c.14.18 1.95 2.98 4.72 4.18.66.28 1.18.45 1.58.58.66.21 1.27.18 1.75.11.53-.08 1.64-.67 1.87-1.32.23-.65.23-1.2.16-1.32-.07-.11-.25-.18-.53-.32z"
        />
        <path
          fill="currentColor"
          d="M16.04 3C9.4 3 4 8.37 4 14.97c0 2.1.55 4.15 1.6 5.96L4 29l8.27-2.16A12.03 12.03 0 0 0 16.04 27C22.68 27 28 21.63 28 15.03 28 8.37 22.68 3 16.04 3zm0 21.82c-1.8 0-3.55-.48-5.08-1.39l-.36-.21-4.9 1.28 1.31-4.78-.24-.39a9.8 9.8 0 0 1-1.5-5.33c0-5.42 4.44-9.83 9.77-9.83s9.77 4.41 9.77 9.83-4.44 9.82-9.77 9.82z"
        />
      </svg>
    </a>
  );
}
