# داشبورد مدیریتی - تست فرانت‌اند

یک داشبورد مدرن و responsive ساخته‌شده با **Next.js 14 (App Router)**، **Chakra UI**، **Tailwind CSS** و **TypeScript** برای نمایش و مدیریت داده‌های کاربران، محصولات و بازی‌ها.

## ویژگی‌های اصلی پروژه

- احراز هویت ساده با API dummyjson.com (login/logout)
- حفاظت مسیرها با `ProtectedRoute`
- سایدبار responsive با حالت جمع‌شونده (mini) در دسکتاپ و Drawer در موبایل
- تم روشن/تاریک کاملاً پشتیبانی‌شده (system preference + toggle دستی)
- صفحه داشبورد (Overview) با کارت‌های آماری، فعالیت اخیر و دسترسی سریع
- لیست کاربران با جستجو، فیلتر جنسیت و صفحه‌بندی
- لیست محصولات با جستجو، فیلتر دسته‌بندی، صفحه‌بندی و نمایش تصویر
- لیست بازی‌ها از API RAWG با جستجو، فیلتر چندگانه ژانر و صفحه جزئیات بازی
- کامپوننت پیشرفته Multi-Select با Headless UI + Tailwind
    - جستجو زنده
    - انتخاب چندگانه
    - گروه‌بندی گزینه‌ها
    - دکمه‌های «همه» و «هیچ»
    - نمایش تعداد انتخاب‌شده + تگ‌های قابل حذف
    - هماهنگی کامل با dark mode

## تکنولوژی‌های استفاده‌شده

- **Next.js 14** (App Router)
- **TypeScript**
- **Chakra UI** v2 + Chakra UI Next.js adapter
- **Tailwind CSS** (برای استایل‌دهی کامپوننت‌های Headless UI)
- **lucide-react** (آیکون‌ها)
- **axios** (درخواست‌های API)
- **dummyjson.com** (داده‌های کاربران و محصولات)
- **RAWG.io API** (داده‌های بازی‌ها)

## پیش‌نیازها

- Node.js ≥ 18
- npm / yarn / pnpm

## نصب و راه‌اندازی

1. مخزن را کلون کنید

```bash
git clone <repository-url>
cd nextjs-dashboard
npm install
#or
yarn install
#or
pnpm install
cp .env.example .env.local

-open .env.local and bellow code inse it
NEXT_PUBLIC_RAWG_API_KEY=your_rawg_api_key_here

npm run dev
# or
yarn dev
# or
pnpm dev

username: emilys  password: emilyspass

name: Mohammad Amin Jahazi
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx               ← با ChakraProvider + CacheProvider
│   ├── page.tsx                 ← موقتاً صفحه تست یا redirect به /dashboard
│   ├── login/
│   │   └── page.tsx
│   ├── dashboard/
│   │   ├── layout.tsx           ← Sidebar + Header مشترک
│   │   ├── users/
│   │   │   └── page.tsx
│   │   ├── products/
│   │   │   └── page.tsx
│   │   └── games/
│   │       ├── page.tsx         ← لیست بازی‌ها + فیلتر + Advanced Select
│   │       └── [id]/
│   │           └── page.tsx     ← جزئیات تک بازی
├── components/
│   ├── AdvancedMultiSelect.tsx  ← کامپوننت پیشرفته درخواست‌شده
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   └── ProtectedRoute.tsx       ← برای حفاظت صفحات داشبورد (اختیاری)
├── context/
│   └── AuthContext.tsx          ← مدیریت لاگین ساده
├── lib/
│   └── api.ts                   ← axios instance یا fetch helper برای dummyjson و RAWG
├── types/
│   └── index.ts                 ← تایپ‌های مشترک (User, Product, Game, ...)
└── theme.ts