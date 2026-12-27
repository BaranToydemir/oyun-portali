# Oyun Portalı

Web Programlama dersi haftalık uygulamaları (İbrahim Baran Toydemir).

## Kurulum ve Çalıştırma

```bash
npm install
cp .env.example .env.local
```

`.env.local` içine kendi PostgreSQL bağlantı adresinizi (`DATABASE_URL`), en az 32 karakterlik `OTURUM_ANAHTARI` değerinizi ve `YONETICI_EPOSTA` adresinizi yazın.

Veritabanı tablolarını oluşturmak için:

```bash
psql -h localhost -U oyun -d gorevdb -f db/sema.sql
```

Ardından geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Haftalık Uygulamalar

### Hafta 6 — Tailwind CSS ile Arayüz Geliştirme
- Flex navigasyon menüsü (`app/layout.tsx`)
- Responsive oyun listesi ızgarası (`app/oyunlar/page.tsx`)
- Yeniden kullanılabilir `OyunKarti` bileşeni (`app/components/OyunKarti.tsx`)
- React Context ile koyu/açık tema geçişi (`TemaSaglayici` ve `TemaButonu`)

### Hafta 7 — Veri Çekme ve API Route'ları
- Merkezi veri katmanı (`lib/oyunlar.ts`)
- Oyun kataloğu API uçları: `GET /api/oyunlar` (`?tur=` filtreli), `POST /api/oyunlar`, `GET /api/oyunlar/[id]`
- Dinamik oyun detay sayfası (`app/oyunlar/[id]/page.tsx`) ve `notFound()` ile 404 yönetimi
- Server Action (`app/actions.ts`) ve `revalidatePath` ile yeni oyun ekleme formu (`app/oyunlar/OyunEkleFormu.tsx`)

### Hafta 11 — Next.js ile Back-end Geliştirme
- Görev (Quest) REST CRUD API: `GET/POST /api/gorevler`, `GET/PATCH/DELETE /api/gorevler/[id]`
- Görev tamamlama ucu: `POST /api/gorevler/[id]/tamamla`
- Zod 4 doğrulama şemaları (`lib/semalar.ts`) ve tutarlı hata yanıtları (`lib/api.ts`)
- `server-only` veri katmanı (`lib/gorevler.ts`) ve `useActionState` görev ekleme formu

### Hafta 12 — Kimlik Doğrulama ve Yetkilendirme
- **Kimlik doğrulama yaklaşımı:** Kendi yazdığımız `scrypt` + rastgele tuz (`lib/parola.ts`) ve `jose` ile HS256 imzalı `httpOnly` JWT oturum çerezi (`lib/oturum.ts`)
- Veri erişim katmanı (`lib/dal.ts`): `cache` + DTO döndüren `mevcutKullanici`, `girisGerekli`, `kimlikDogrula`
- Kayıt, giriş ve profil sayfaları (`app/kayit`, `app/giris`, `app/profil`) ile ortak `HesapFormu`
- Oturum API'si (`GET/POST/DELETE /api/oturum`) ve iyimser `proxy.ts` yönlendirmesi
- Rol tabanlı yetkilendirme ve `PATCH /api/kullanicilar/[id]` yönetici rol güncelleme ucu

### Hafta 13 — Full-Stack Entegrasyon ve Güvenlik
- **PostgreSQL geçişi:** `pg` bağlantı havuzu (`lib/db.ts`), `db/sema.sql`, parametreli SQL sorgularıyla yeniden yazılan `lib/gorevler.ts`, `lib/kullanicilar.ts` ve `lib/tamamlama.ts`
- **Ortam değişkeni doğrulaması:** Zod ile açılışta doğrulama (`lib/env.ts`) ve `.env.example` şablonu
- **Güvenlik önlemleri:**
  - Parametreli sorgularla SQL injection koruması
  - `PRIMARY KEY (kullanici_id, gorev_id)` + `ON CONFLICT DO NOTHING` ile yarış durumu (race condition) koruması
  - Sunucu tarafı XP hesaplama (`TamamlaDugmesi` + `tamamla` Server Action)
  - Kaba kuvvet koruması (`lib/sinir.ts`: 15 dakikada 5 hatalı deneme -> 429) ve `23505` UNIQUE e-posta ihlali yakalama
  - Son 24 saatte en fazla 5 görev tamamlama sınırı (Ödev 3)
- **Performans ve hata yönetimi:** `Promise.all` ile paralel sorgular, `app/error.tsx`, `app/yonetim/error.tsx`, `app/gorevler/loading.tsx`, `app/yonetim/loading.tsx`, `app/liderlik/loading.tsx`
- **Yönetim paneli:** `/yonetim` (özet istatistikler, görev tablosu, iki adımlı `SilDugmesi` onayı — Ödev 2), `/yonetim/gorevler/[id]` (ortak `GorevFormu`), `/yonetim/kullanicilar` (rol yönetimi)
- **Liderlik tablosu (Ödev 1):** `/liderlik` sayfasında tek `SELECT` (`JOIN`, `GROUP BY`, `ORDER BY`, `LIMIT 10`) ile ilk 10 oyuncu sıralaması
- **Güvenlik denetimi notu (Bonus):** `app/hesap/actions.ts` içindeki `kayitOl` eyleminde eş zamanlı kayıt yarış durumu (`23505` UNIQUE ihlali) ve `girisYap` / `POST /api/oturum` uçlarındaki sınırsız parola denemesi (`lib/sinir.ts` ile 15 dk / 5 deneme sınırı) kapatıldı; ayrıca `app/api/gorevler/[id]/tamamla` ucu da sunucu tarafı 24 saatlik sınır ve veritabanı birincil anahtar kısıtıyla güncellendi.
