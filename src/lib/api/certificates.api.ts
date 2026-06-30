import { createCrudApi } from "@/lib/api/crud";
import type { Certificate, CertificateCreate, CertificateUpdate } from "@/types/certificate.types";

export const certificatesApi = createCrudApi<Certificate, CertificateCreate, CertificateUpdate>("/api/v1/Certificates");
