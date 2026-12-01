import { permanentRedirect } from "next/navigation";

/**
 * Legacy `/services` hub — permanently redirected to Colorectal Surgery.
 * Individual treatment URLs under `/services/...` remain unchanged.
 */
export default function ServicesRedirectPage() {
  permanentRedirect("/colorectal-surgery");
}
