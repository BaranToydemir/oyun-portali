# Oyun Portalı

Web Programlama dersi haftalık uygulamaları (İbrahim Baran Toydemir).

## Kurulum ve Çalıştırma

```bash
npm install
cp .env.example .env.local
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Hafta 6 — Tailwind CSS ile Arayüz Geliştirme
- Flex navigasyon menüsü (`app/layout.tsx`)
- Responsive oyun listesi ızgarası (`app/oyunlar/page.tsx`)
- Yeniden kullanılabilir `OyunKarti` bileşeni (`app/components/OyunKarti.tsx`)
- React Context ile koyu/açık tema geçişi (`TemaSaglayici` ve `TemaButonu`)

## Hafta 7 — Veri Çekme ve API Route'ları
- Merkezi veri katmanı (`lib/oyunlar.ts`)
- Oyun kataloğu API uçları: `GET /api/oyunlar` (`?tur=` filtreli), `POST /api/oyunlar`, `GET /api/oyunlar/[id]`
- Dinamik oyun detay sayfası (`app/oyunlar/[id]/page.tsx`) ve `notFound()` ile 404 yönetimi
- Server Action (`app/actions.ts`) ve `revalidatePath` ile yeni oyun ekleme formu (`app/oyunlar/OyunEkleFormu.tsx`)

## Hafta 11 — Next.js ile Back-end Geliştirme
- Görev (Quest) REST CRUD API: `GET/POST /api/gorevler`, `GET/PATCH/DELETE /api/gorevler/[id]`
- Görev tamamlama ucu: `POST /api/gorevler/[id]/tamamla` (404 / 409 kontrolü ve `{ oyuncu, kazanilanXp }`)
- Zod 4 doğrulama şemaları (`lib/semalar.ts`) ve tutarlı hata yanıtları (`lib/api.ts`)
- `server-only` veri katmanı (`lib/gorevler.ts`) ve `proxy.ts` ile API anahtarı koruması
- `useActionState` ile alan bazlı hata gösteren görev ekleme formu (`app/gorevler/yeni/GorevFormu.tsx`)
