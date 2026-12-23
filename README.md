# Oyun Portalı

Web Programlama dersi haftalık uygulamaları (İbrahim Baran Toydemir).

## Kurulum ve Çalıştırma

```bash
npm install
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
