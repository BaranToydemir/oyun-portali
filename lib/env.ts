import "server-only";
import * as z from "zod";

// Ortam değişkenleri uygulama açılırken bir kez doğrulanır.
// Eksik ya da hatalı bir değer, ilk istekte değil hemen ve anlaşılır bir mesajla fark edilir.
const EnvSemasi = z.object({
  DATABASE_URL: z
    .string()
    .startsWith("postgres", "DATABASE_URL bir PostgreSQL adresi olmalı"),
  OTURUM_ANAHTARI: z
    .string()
    .min(32, "OTURUM_ANAHTARI en az 32 karakter olmalı"),
  YONETICI_EPOSTA: z.email().optional(),
});

export const env = EnvSemasi.parse(process.env);
