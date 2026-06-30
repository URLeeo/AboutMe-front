export interface Certificate {
  id: string;
  userProfileId: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string | null;
  certificateUrl: string;
}

export type CertificateCreate = Omit<Certificate, "id">;
export type CertificateUpdate = Partial<CertificateCreate> & { id: string };
