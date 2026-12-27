import "server-only";
import { Pool, type QueryResultRow } from "pg";
import { env } from "./env";

// Tek bir bağlantı havuzu. Geliştirmede dosyalar her kaydedildiğinde yeniden yüklendiği için
// havuzu globalThis üzerinde tutuyoruz; yoksa her kayıtta yeni bir havuz açılır.
const depo = globalThis as unknown as { havuz?: Pool };
const havuz = (depo.havuz ??= new Pool({
  connectionString: env.DATABASE_URL,
  max: 10,
}));

// Tüm sorgular buradan geçer. Değerler HER ZAMAN ayrı dizide gönderilir ($1, $2, ...)
export async function sorgu<T extends QueryResultRow>(
  metin: string,
  degerler: unknown[] = []
) {
  const sonuc = await havuz.query<T>(metin, degerler);
  return sonuc.rows;
}
