# Sağlık Pusulası

Android ve iOS için geliştirilen, besinler ve vücut bölgeleri hakkında rehberlik sunan modern bir sağlık uygulaması.

## Açıklama

Sağlık Pusulası, kullanıcıların farklı vücut bölgelerini ve sağlık hedeflerini destekleyebilecek besinleri keşfetmesine yardımcı olur. Bu depo, uygulamanın temel proje iskeletini içerir.

## Teknolojiler

- [Expo](https://expo.dev/) — React Native geliştirme platformu
- [React Native](https://reactnative.dev/) — Mobil UI framework
- [TypeScript](https://www.typescriptlang.org/) — Tip güvenliği
- [Expo Router](https://docs.expo.dev/router/introduction/) — Dosya tabanlı navigasyon

## Gereksinimler

- [Node.js](https://nodejs.org/) (LTS önerilir)
- npm veya yarn
- [Expo Go](https://expo.dev/go) (fiziksel cihazda test için)

## Kurulum

```bash
git clone https://github.com/<kullanici>/health-compass.git
cd health-compass
npm install
```

## Çalıştırma

```bash
# Geliştirme sunucusunu başlat
npm start

# Android emülatör veya cihaz
npm run android

# iOS simülatör (yalnızca macOS)
npm run ios
```

Expo Go ile test etmek için `npm start` çalıştırıp terminalde çıkan QR kodu telefonunuzla tarayın.

## Proje Yapısı

```
app/                 # Expo Router ekranları
  _layout.tsx        # Kök Stack layout
  index.tsx          # Ana ekran

src/
  components/        # Yeniden kullanılabilir UI bileşenleri
  data/              # Statik veri dosyaları
  types/             # TypeScript tip tanımları
  theme/             # Renk ve tema sabitleri
  utils/             # Yardımcı fonksiyonlar
```

## Lisans

Bu proje eğitim ve geliştirme amaçlıdır.
