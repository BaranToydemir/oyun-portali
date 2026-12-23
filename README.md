# Oyun Portalı

Web Programlama dersi haftalık uygulamaları (İbrahim Baran Toydemir).

## Kurulum ve Çalıştırma

```bash
npm install
```

Proje kökünde `.env.local` dosyası oluşturun:

```env
OTURUM_ANAHTARI=buraya-rastgele-32-bayt-base64-anahtar
YONETICI_EPOSTA=hoca@ornek.edu.tr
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
- `server-only` veri katmanı (`lib/gorevler.ts`) ve `useActionState` görev ekleme formu (`app/gorevler/yeni/GorevFormu.tsx`)

### Hafta 12 — Kimlik Doğrulama ve Yetkilendirme
- **Kimlik doğrulama yaklaşımı:** Kendi yazdığımız `scrypt` + rastgele tuz (`lib/parola.ts`) ve `jose` ile HS256 imzalı `httpOnly` JWT oturum çerezi (`lib/oturum.ts`)
- Veri erişim katmanı (`lib/dal.ts`): `cache` + DTO döndüren `mevcutKullanici`, `girisGerekli`, `kimlikDogrula`
- Kayıt, giriş ve profil sayfaları (`app/kayit`, `app/giris`, `app/profil`) ile ortak `HesapFormu`
- Oturum API'si (`GET/POST/DELETE /api/oturum`) ve iyimser `proxy.ts` yönlendirmesi
- Rol tabanlı yetkilendirme: görev ekleme/güncelleme/silme yalnızca `yonetici` rolüne açık
- Oturuma bağlı görev tamamlama (`POST /api/gorevler/[id]/tamamla`): giriş zorunlu (401), kullanıcı başına tek sefer (409), profilde tamamlanan görevler ve toplam XP gösterimi
- Bonus: `PATCH /api/kullanicilar/[id]` yönetici rol güncelleme ucu
