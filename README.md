# 🚀 MODERN ENTERPRISE SaaS & E-COMMERCE BOILERPLATE

⚠️ **Disclaimer:** Bu proje, kurumsal seviyedeki SaaS ve E-ticaret altyapı iş akışlarını sergilemek amacıyla geliştirilmiş, tamamen anonimleştirilmiş bir referans mimaridir. Herhangi bir ticari kuruluşun özel verisini, ticari sırlarını veya aktif sistemlerini temsil etmez. Tüm iş mantığı ve UI bileşenleri genel geçer **Enterprise** standartlarına göre baştan inşa edilmiştir.

This is a **Next.js 14+** enterprise-grade SaaS & E-commerce infrastructure project. It showcases modern web architecture, robust database integration, and clean business logic patterns for multi-tenant ecosystems.

## 🚀 Key Engineering Highlights
Bu proje, karmaşık pazar yeri akışlarını (Ikas/Shopify modellemesi) yönetmek için inşa edilmiş bir "Software Architect" portfolyo örneğidir:

- **Full-Stack SaaS Architecture:** Hem yüksek performanslı bir mağaza ön yüzü (Storefront) hem de gelişmiş bir yönetim paneli (Admin/Owner Dashboard) içeren bütünleşik yapı.
- **Multi-Tenant Ready:** Farklı işletmelerin kendi mağazalarını yönetebileceği, ölçeklenebilir ve hiyerarşik veri modeli.
- **RBAC (Role-Based Access Control):** Next.js Middleware ve Server Actions ile sıkılaştırılmış uçtan uca yetkilendirme katmanı (SaaS Owner, Merchant ve User rolleri).
- **Relational Excellence:** PostgreSQL & Prisma ORM kullanılarak kurgulanmış, yüksek tutarlılığa sahip veri şeması ve optimize edilmiş sorgular.
- **Modern UI/UX:** Tailwind CSS ve Framer Motion ile zenginleştirilmiş, fütüristik "Orange/Slate" temalı, Responsive ve Premium kullanıcı deneyimi.
- **Type-Safe Development:** Zod ile güçlü şema doğrulama (validation) ve uçtan uca kusursuz TypeScript entegrasyonu.

## 🛠️ Tech Stack
- **Frontend:** Next.js 14/15 (App Router), Tailwind CSS, Framer Motion, Lucide Icons
- **Backend:** Next.js API Routes & Server Actions, Zod Validation
- **Database:** PostgreSQL (Relational)
- **ORM:** Prisma ORM
- **Security & Auth:** NextAuth.js / Secure JWT-based Middleware Protection
- **Theming:** Next-Themes (Dark/Light mode support)

## 📦 Getting Started

### 1. Bağımlılıkları Yükleyin
```bash
npm install --legacy-peer-deps
```

### 2. Çevre Değişkenlerini Hazırlayın
`.env.example` dosyasını `.env` olarak kopyalayın ve kendi veritabanı (PostgreSQL) ve Auth bilgilerinizi girin.
```bash
cp .env.example .env
```

### 3. Veritabanını Yapılandırın
```bash
npx prisma generate
npx prisma db push
```

### 4. Geliştirme Sunucusunu Başlatın
```bash
npm run dev
```
Tarayıcınızdan `http://localhost:3000` adresini açarak sistemi görüntüleyebilirsiniz.

## 📖 Case Study (Deep Dive)
Bu projenin mimari kararları, Prisma ORM ile alınan performans iyileştirmeleri ve e-ticaret altyapılarındaki lojistik optimizasyon süreçleri hakkında yazdığım teknik analizlere buradan ulaşabilirsiniz:

👉 [https://medium.com/@mert.cin] (Makaleler güncellenmektedir)

## 👨‍💻 Contact & Consultancy
**Mert Çin** - Software Consultant & Computer Engineer

- **LinkedIn:** [https://www.linkedin.com/in/mertcin/]
- **E-mail:** [mertcin0@outlook.com]

---
*Built with ❤️ for the Developer Community.*
