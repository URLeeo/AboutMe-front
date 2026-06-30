export interface Template {
  id: string;
  name: string;
  previewImageUrl: string;
  cssFileUrl: string;
}

export type TemplateCreate = Omit<Template, "id">;
export type TemplateUpdate = Template;
