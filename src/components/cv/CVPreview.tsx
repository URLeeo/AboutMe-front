import { ClassicCVTemplate } from "@/components/cv/ClassicCVTemplate";
import { ModernCVTemplate } from "@/components/cv/ModernCVTemplate";
import type { Certificate } from "@/types/certificate.types";
import type { Education } from "@/types/education.types";
import type { Experience } from "@/types/experience.types";
import type { SocialMedia } from "@/types/socialMedia.types";
import type { UserProfile } from "@/types/userProfile.types";

interface CVPreviewProps {
  profile?: UserProfile | null;
  educations?: Education[];
  experiences?: Experience[];
  certificates?: Certificate[];
  socials?: SocialMedia[];
  name?: string;
  email?: string;
  template?: "modern" | "classic";
  variant?: "full" | "compact";
}

export function CVPreview(props: CVPreviewProps) {
  if (props.template === "classic") return <ClassicCVTemplate {...props} />;
  return <ModernCVTemplate {...props} compact={props.variant === "compact"} />;
}
