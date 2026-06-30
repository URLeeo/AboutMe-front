"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { toDateInput } from "@/lib/utils";
import type { Certificate } from "@/types/certificate.types";
import type { Education } from "@/types/education.types";
import type { Experience } from "@/types/experience.types";
import type { SocialMedia } from "@/types/socialMedia.types";
import type { Template } from "@/types/template.types";
import type { UserProfile } from "@/types/userProfile.types";

const url = z.string().url("Enter a valid URL");
const profileSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  bio: z.string().min(1, "Bio is required").max(150),
  profileImageUrl: url,
  websiteUrl: url,
  phoneNumber: z.string().regex(/^\d+$/, "Phone number must contain only digits").max(24),
  location: z.string().min(1, "Location is required").max(150),
  templateId: z.string().min(1, "Template is required")
});
const educationSchema = z.object({
  schoolName: z.string().min(1).max(100),
  degree: z.string().min(1).max(100),
  fieldOfStudy: z.string().min(1).max(100),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  userProfileId: z.string().min(1)
});
const experienceSchema = z.object({
  companyName: z.string().min(1).max(100),
  position: z.string().min(1).max(100),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  description: z.string().max(160).optional(),
  userProfileId: z.string().min(1)
});
const certificateSchema = z.object({
  userProfileId: z.string().min(1),
  title: z.string().min(1).max(100),
  issuer: z.string().min(1).max(100),
  issueDate: z.string().min(1),
  expiryDate: z.string().optional(),
  certificateUrl: url
});
const socialSchema = z.object({
  platform: z.string().min(1).max(100),
  url,
  userProfileId: z.string().min(1)
});
const templateSchema = z.object({
  name: z.string().min(1).max(100),
  previewImageUrl: url,
  cssFileUrl: z.string().min(1)
});

function clean<T extends object>(values: T): T {
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value === "" ? null : value])) as T;
}

export function UserProfileForm({ initial, userId, templates, onSubmit }: { initial?: UserProfile; userId: string; templates: Template[]; onSubmit: (values: z.infer<typeof profileSchema>) => Promise<void> }) {
  const { register, handleSubmit, formState } = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      userId: initial?.userId ?? userId,
      bio: initial?.bio ?? "",
      profileImageUrl: initial?.profileImageUrl ?? "",
      websiteUrl: initial?.websiteUrl ?? "",
      phoneNumber: initial?.phoneNumber ?? "",
      location: initial?.location ?? "",
      templateId: initial?.templateId ?? ""
    }
  });
  return (
    <form className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="rounded-lg border border-slate-200 p-4">
        <h3 className="font-semibold text-slate-950">Professional summary</h3>
        <p className="mb-4 mt-1 text-sm text-slate-500">A short, recruiter-friendly intro shown at the top of your public CV.</p>
        <Textarea label="Bio" helperText="Maximum 150 characters according to the backend validator." error={formState.errors.bio?.message} {...register("bio")} />
      </div>
      <div className="rounded-lg border border-slate-200 p-4">
        <h3 className="font-semibold text-slate-950">Contact information</h3>
        <p className="mb-4 mt-1 text-sm text-slate-500">These details are used by the CV preview and public page.</p>
        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Profile image URL" helperText="Use an http or https image URL." error={formState.errors.profileImageUrl?.message} {...register("profileImageUrl")} />
          <Input label="Website URL" error={formState.errors.websiteUrl?.message} {...register("websiteUrl")} />
          <Input label="Phone number" helperText="Digits only." error={formState.errors.phoneNumber?.message} {...register("phoneNumber")} />
          <Input label="Location" error={formState.errors.location?.message} {...register("location")} />
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 p-4">
        <h3 className="font-semibold text-slate-950">Public profile settings</h3>
        <p className="mb-4 mt-1 text-sm text-slate-500">Choose the template connected to this profile.</p>
        <Select label="Template" error={formState.errors.templateId?.message} {...register("templateId")}>
          <option value="">Select template</option>
          {templates.map((template) => <option key={template.id} value={template.id}>{template.name}</option>)}
        </Select>
      </div>
      <input type="hidden" {...register("userId")} />
      <Button className="w-fit" disabled={formState.isSubmitting}>Save profile</Button>
    </form>
  );
}

export function EducationForm({ initial, profileId, onSubmit }: { initial?: Education; profileId: string; onSubmit: (values: Education) => Promise<void> }) {
  const { register, handleSubmit, formState } = useForm<Education>({ resolver: zodResolver(educationSchema), defaultValues: { ...initial, userProfileId: initial?.userProfileId ?? profileId, startDate: toDateInput(initial?.startDate), endDate: toDateInput(initial?.endDate) } });
  return <form className="grid gap-4" onSubmit={handleSubmit((values) => onSubmit(clean(values)))}><Input label="School" error={formState.errors.schoolName?.message} {...register("schoolName")} /><Input label="Degree" error={formState.errors.degree?.message} {...register("degree")} /><Input label="Field of study" error={formState.errors.fieldOfStudy?.message} {...register("fieldOfStudy")} /><div className="grid gap-4 sm:grid-cols-2"><Input label="Start date" type="date" error={formState.errors.startDate?.message} {...register("startDate")} /><Input label="End date" type="date" error={formState.errors.endDate?.message} {...register("endDate")} /></div><input type="hidden" {...register("userProfileId")} /><Button disabled={formState.isSubmitting}>Save education</Button></form>;
}

export function ExperienceForm({ initial, profileId, onSubmit }: { initial?: Experience; profileId: string; onSubmit: (values: Experience) => Promise<void> }) {
  const { register, handleSubmit, formState } = useForm<Experience>({ resolver: zodResolver(experienceSchema), defaultValues: { ...initial, userProfileId: initial?.userProfileId ?? profileId, startDate: toDateInput(initial?.startDate), endDate: toDateInput(initial?.endDate), description: initial?.description ?? "" } });
  return <form className="grid gap-4" onSubmit={handleSubmit((values) => onSubmit(clean(values)))}><Input label="Company" error={formState.errors.companyName?.message} {...register("companyName")} /><Input label="Position" error={formState.errors.position?.message} {...register("position")} /><div className="grid gap-4 sm:grid-cols-2"><Input label="Start date" type="date" error={formState.errors.startDate?.message} {...register("startDate")} /><Input label="End date" type="date" error={formState.errors.endDate?.message} {...register("endDate")} /></div><Textarea label="Description" error={formState.errors.description?.message} {...register("description")} /><input type="hidden" {...register("userProfileId")} /><Button disabled={formState.isSubmitting}>Save experience</Button></form>;
}

export function CertificateForm({ initial, profileId, onSubmit }: { initial?: Certificate; profileId: string; onSubmit: (values: Certificate) => Promise<void> }) {
  const { register, handleSubmit, formState } = useForm<Certificate>({ resolver: zodResolver(certificateSchema), defaultValues: { ...initial, userProfileId: initial?.userProfileId ?? profileId, issueDate: toDateInput(initial?.issueDate), expiryDate: toDateInput(initial?.expiryDate) } });
  return <form className="grid gap-4" onSubmit={handleSubmit((values) => onSubmit(clean(values)))}><Input label="Title" error={formState.errors.title?.message} {...register("title")} /><Input label="Issuer" error={formState.errors.issuer?.message} {...register("issuer")} /><div className="grid gap-4 sm:grid-cols-2"><Input label="Issue date" type="date" error={formState.errors.issueDate?.message} {...register("issueDate")} /><Input label="Expiry date" type="date" error={formState.errors.expiryDate?.message} {...register("expiryDate")} /></div><Input label="Certificate URL" error={formState.errors.certificateUrl?.message} {...register("certificateUrl")} /><input type="hidden" {...register("userProfileId")} /><Button disabled={formState.isSubmitting}>Save certificate</Button></form>;
}

export function SocialMediaForm({ initial, profileId, onSubmit }: { initial?: SocialMedia; profileId: string; onSubmit: (values: SocialMedia) => Promise<void> }) {
  const { register, handleSubmit, formState } = useForm<SocialMedia>({ resolver: zodResolver(socialSchema), defaultValues: { ...initial, platform: initial?.platform ?? "", url: initial?.url ?? "", userProfileId: initial?.userProfileId ?? profileId } });
  return <form className="grid gap-4" onSubmit={handleSubmit((values) => onSubmit(clean(values)))}><Input label="Platform" error={formState.errors.platform?.message} {...register("platform")} /><Input label="URL" error={formState.errors.url?.message} {...register("url")} /><input type="hidden" {...register("userProfileId")} /><Button disabled={formState.isSubmitting}>Save link</Button></form>;
}

export function TemplateForm({ initial, onSubmit }: { initial?: Template; onSubmit: (values: Template) => Promise<void> }) {
  const { register, handleSubmit, formState } = useForm<Template>({ resolver: zodResolver(templateSchema), defaultValues: initial ?? { name: "", previewImageUrl: "", cssFileUrl: "" } });
  return <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}><Input label="Name" error={formState.errors.name?.message} {...register("name")} /><Input label="Preview image URL" error={formState.errors.previewImageUrl?.message} {...register("previewImageUrl")} /><Input label="CSS file URL" error={formState.errors.cssFileUrl?.message} {...register("cssFileUrl")} /><Button disabled={formState.isSubmitting}>Save template</Button></form>;
}
