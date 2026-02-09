# دليل تدريبي شامل — مشروع إدارة جهات الاتصال (Contact Manager)

> هذا الدليل مُعَدّ للمتدرب المبتدئ الذي يريد فهم المشروع من الصفر.
> كل مصطلح تقني يُشرح فوراً بلغة بسيطة مع تشبيه من الحياة اليومية.

---

## فهرس المحتويات

1. [ما هذا المشروع؟](#1--ما-هذا-المشروع)
2. [الأدوات والتقنيات المستخدمة](#2--الأدوات-والتقنيات-المستخدمة)
3. [هيكل المشروع — خريطة المبنى](#3--هيكل-المشروع--خريطة-المبنى)
4. [كيف يبدأ التطبيق؟ — تسلسل التشغيل](#4--كيف-يبدأ-التطبيق--تسلسل-التشغيل)
5. [نظام التوجيه (Routing)](#5--نظام-التوجيه-routing)
6. [الموديلات (Models) — تعريف شكل البيانات](#6--الموديلات-models--تعريف-شكل-البيانات)
7. [طبقة الخدمات (Services) — المحرك الخفي](#7--طبقة-الخدمات-services--المحرك-الخفي)
8. [المكونات (Components) — واجهة المستخدم](#8--المكونات-components--واجهة-المستخدم)
9. [النماذج والتحقق (Forms & Validation)](#9--النماذج-والتحقق-forms--validation)
10. [نظام الصلاحيات (Authorization)](#10--نظام-الصلاحيات-authorization)
11. [التصميم والتنسيق (Styling)](#11--التصميم-والتنسيق-styling)
12. [تدفق العمليات الكامل — سيناريوهات عملية](#12--تدفق-العمليات-الكامل--سيناريوهات-عملية)
13. [أخطاء شائعة وكيفية تجنبها](#13--أخطاء-شائعة-وكيفية-تجنبها)
14. [ملخص نهائي](#14--ملخص-نهائي)

---

## 1 — ما هذا المشروع؟

### التشبيه: دفتر هاتف ذكي

تخيّل أنك تملك دفتر هاتف ورقي قديم. فيه أسماء أصدقائك، أرقامهم، وإيميلاتهم.

هذا المشروع هو **نسخة ذكية رقمية** من ذلك الدفتر، لكن مع ميزات إضافية:

| دفتر الهاتف الورقي | تطبيقنا |
|---|---|
| تقلّب الصفحات لتبحث عن اسم | تفتح صفحة وتشوف كل جهات الاتصال دفعة واحدة |
| تكتب بالقلم اسم جديد | تضغط زر "إضافة" وتعبّي نموذج إلكتروني |
| تشطب بالقلم على اسم قديم | تضغط زر "حذف" ويختفي فوراً |
| أي شخص يمسك الدفتر يقدر يعدّل | فقط المدير (Admin) يقدر يعدّل ويحذف |
| ما في كلمة سر | لازم تسجّل دخول أولاً |

### ماذا يستطيع المستخدم أن يفعل؟

- **عرض** جهات الاتصال — قائمة بكل الأشخاص المُسجّلين
- **إضافة** جهة اتصال جديدة — اسم، إيميل، رقم هاتف، ملاحظات
- **تعديل** جهة اتصال موجودة — تغيير أي بيانات
- **حذف** جهة اتصال — إزالتها نهائياً
- **تسجيل دخول / خروج** — نظام حماية بصلاحيات

> **ملاحظة مهمة:** عمليات الإضافة والتعديل والحذف متاحة فقط للمدير (ADMIN). المستخدم العادي (USER) يستطيع فقط العرض.

---

## 2 — الأدوات والتقنيات المستخدمة

### Angular — إطار العمل (صندوق الأدوات)

**التشبيه:** تخيّل أنك تريد بناء بيت. بدل ما تصنع كل أداة بنفسك (مطرقة، منشار، مسامير...)، تشتري **صندوق أدوات جاهز** فيه كل شيء تحتاجه.

Angular هو صندوق الأدوات هذا. يوفر لك:
- طريقة لبناء الصفحات (Components)
- طريقة للتنقل بين الصفحات (Router)
- طريقة لإدارة النماذج (Forms)
- طريقة لتنظيم الكود (Modules, Services)

**إصدار المشروع:** Angular 21

### TypeScript — اللغة (العربية بقواعد صارمة)

**التشبيه:** تخيّل الفرق بين كتابة رسالة عادية وكتابة مقالة رسمية. في الرسالة العادية ممكن تكتب أي شيء، لكن في المقالة الرسمية لازم تلتزم بقواعد النحو والصرف.

TypeScript هي JavaScript (لغة البرمجة الأساسية للويب) لكن مع **قواعد صارمة**:
- لازم تحدد نوع كل متغير (هل هو نص؟ رقم؟ تاريخ؟)
- لو كتبت خطأ، تنبّهك **قبل** ما تشغّل البرنامج
- تساعدك بالإكمال التلقائي أثناء الكتابة

```typescript
// JavaScript — بدون قواعد
let name = "أحمد";
name = 123;  // ما في مشكلة! (لكن هذا غلط منطقياً)

// TypeScript — بقواعد صارمة
let name: string = "أحمد";
name = 123;  // خطأ! TypeScript يمنعك لأن name لازم يكون نص
```

### SCSS — لغة التنسيق (مصمم الديكور)

**التشبيه:** لما تبني بيت، تحتاج مصمم ديكور يختار الألوان، الخطوط، المسافات، ويضمن إن كل غرفة تتناسق مع الباقي.

SCSS (وهي نسخة متطورة من CSS) هي مصمم الديكور. تسمح لك بـ:
- تعريف **متغيرات** للألوان (`$primary: #3b82f6`) — اللون الأساسي
- إنشاء **قوالب جاهزة** (Mixins) — مثل "شكل الزر" تستخدمه في كل مكان
- **تنظيم** الأنماط بشكل هرمي — بدل كتابة أنماط طويلة ومكررة

### RxJS — إدارة العمليات غير المتزامنة (سير توصيل الطلبات)

**التشبيه:** تخيّل أنك طلبت طعاماً من مطعم عبر تطبيق توصيل:

1. تضغط "اطلب" ← الطلب يُرسل للمطعم
2. تنتظر (لا تقف عند الباب!) ← تتابع حياتك
3. يصلك إشعار "الطلب جاهز" ← تستلم الطعام

RxJS يعمل بنفس الطريقة:
1. ترسل طلب بيانات للسيرفر (Observable)
2. التطبيق لا يتجمد أثناء الانتظار
3. لما تصل البيانات، يتم تنفيذ الكود المحدد (subscribe)

```typescript
// مثال: طلب جهات الاتصال من السيرفر
this.api.getAll().subscribe((contacts) => {
  // هنا نستلم البيانات — مثل استلام الطعام من عامل التوصيل
  this.contactsSignal.set(contacts);
});
```

> **مصطلح مهم:** `Observable` = طلب قيد الانتظار | `subscribe` = "بلّغني لما يجهز" | `pipe` = "قبل ما تعطيني النتيجة، عدّلها بالطريقة التالية..."

---

## 3 — هيكل المشروع — خريطة المبنى

### التشبيه: مبنى متعدد الطوابق

تخيّل المشروع كمبنى مكاتب. كل طابق (مجلد) له وظيفة محددة:

```
src/
├── main.ts                    ← 🔑 مفتاح تشغيل المبنى (نقطة البداية)
├── styles.scss                ← 🎨 دليل الهوية البصرية العام
├── styles/
│   ├── _variables.scss        ← 📐 القياسات والألوان الأساسية
│   ├── _mixins.scss           ← 🧩 قوالب التصميم الجاهزة
│   ├── _base.scss             ← 🏗️ الأساسات (إعادة ضبط المتصفح)
│   ├── _layout.scss           ← 📏 تخطيط الصفحة العام
│   ├── _components.scss       ← 🔘 أنماط العناصر المشتركة (أزرار، حقول...)
│   └── _pages.scss            ← 📄 أنماط خاصة بالصفحات
│
└── app/
    ├── app.ts                 ← 🏢 المبنى الرئيسي (المكون الجذري)
    ├── app.html               ← 🖼️ هيكل المبنى (Header + محتوى + Footer)
    ├── app.config.ts           ← ⚙️ إعدادات المبنى (ماذا نحتاج لتشغيله؟)
    ├── app.routes.ts           ← 🗺️ خريطة الطرق الرئيسية
    │
    ├── core/                   ← 🏗️ البنية التحتية (الأساسات)
    │   ├── api/                ← 📡 خدمات الاتصال بالسيرفر
    │   │   ├── auth-api.service.ts       ← العقد: "كيف نتعامل مع تسجيل الدخول"
    │   │   ├── contact-api.service.ts    ← العقد: "كيف نتعامل مع جهات الاتصال"
    │   │   ├── providers.ts              ← التوصيلات: "مَن ينفّذ هذه العقود؟"
    │   │   └── mock/                     ← 🎭 بيانات وهمية للتطوير
    │   │       ├── mock-auth-api.service.ts
    │   │       └── mock-contact-api.service.ts
    │   ├── guards/             ← 🛡️ حراس الأمن
    │   │   ├── auth.guard.ts             ← "هل أنت مسجّل دخول؟"
    │   │   ├── role.guard.ts             ← "هل أنت مدير؟"
    │   │   └── unsaved-changes.guard.ts  ← "عندك تغييرات غير محفوظة!"
    │   └── layout/             ← 📐 الإطار العام
    │       ├── header/                   ← الشريط العلوي
    │       └── footer/                   ← الشريط السفلي
    │
    ├── features/               ← 🏠 الغرف الرئيسية (الوظائف)
    │   ├── auth/               ← 🔐 غرفة تسجيل الدخول
    │   │   ├── auth.routes.ts
    │   │   ├── models/
    │   │   │   ├── user.model.ts
    │   │   │   └── role.model.ts
    │   │   └── pages/
    │   │       └── login/
    │   └── contacts/           ← 📇 غرفة إدارة جهات الاتصال
    │       ├── contacts.routes.ts
    │       ├── models/
    │       │   └── contact.model.ts
    │       ├── components/
    │       │   ├── contact-card/
    │       │   └── contact-form/
    │       └── pages/
    │           ├── contact-list/
    │           ├── contact-detail/
    │           ├── contact-add/
    │           └── contact-edit/
    │
    ├── shared/                 ← 🧰 الأدوات المشتركة
    │   └── components/
    │       ├── confirm-dialog/           ← نافذة تأكيد الحذف
    │       └── validation-message/       ← رسائل الخطأ في النماذج
    │
    └── state/                  ← 🧠 الذاكرة المركزية
        ├── auth-state.service.ts         ← "مَن المستخدم الحالي؟"
        └── contact-state.service.ts      ← "ما جهات الاتصال الحالية؟"
```

### شرح كل طابق:

| المجلد | التشبيه | الوظيفة |
|---|---|---|
| `core/` | أساسات المبنى | الأشياء التي تعمل في الخلفية: اتصال بالسيرفر، حراسة، إطار عام |
| `features/` | الغرف الرئيسية | كل ميزة في التطبيق لها غرفتها الخاصة (تسجيل دخول، جهات اتصال) |
| `shared/` | صندوق الأدوات المشترك | مكونات تُستخدم في أكثر من مكان (نافذة التأكيد، رسائل الخطأ) |
| `state/` | الذاكرة المركزية | تخزين الحالة الحالية: مَن مسجّل؟ ما البيانات المعروضة؟ |
| `styles/` | دليل الهوية البصرية | الألوان، الخطوط، المسافات، وقوالب التصميم |

---

## 4 — كيف يبدأ التطبيق؟ — تسلسل التشغيل

### التشبيه: تشغيل سيارة

| الخطوة | السيارة | التطبيق |
|---|---|---|
| 1 | تُدخِل المفتاح | `main.ts` يبدأ التشغيل |
| 2 | المحرك يعمل بالإعدادات المحددة | `app.config.ts` يُحمّل الإعدادات |
| 3 | لوحة القيادة تظهر | `app.ts` يعرض الهيكل العام |
| 4 | تختار الطريق | `app.routes.ts` يحدد أي صفحة تظهر |

### الخطوة 1: `main.ts` — إدخال المفتاح

```typescript
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

**ماذا يحدث هنا؟**
- `bootstrapApplication` = "شغّل التطبيق!"
- `App` = المكوّن الرئيسي (لوحة القيادة)
- `appConfig` = الإعدادات (ماذا يحتاج التطبيق ليعمل)
- `.catch(...)` = لو حصل خطأ أثناء التشغيل، اعرضه في وحدة التحكم (Console)

### الخطوة 2: `app.config.ts` — إعدادات المحرك

```typescript
// src/app/app.config.ts
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { apiProviders } from '@core/api/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),  // مراقبة الأخطاء العامة
    provideRouter(routes),                 // نظام التوجيه (الخرائط)
    ...apiProviders,                       // خدمات الاتصال بالسيرفر
  ]
};
```

**ماذا يحدث هنا؟**
- `provideRouter(routes)` = "استخدم هذه الخريطة للتنقل بين الصفحات"
- `...apiProviders` = "استخدم هذه الخدمات للتواصل مع السيرفر" (حالياً بيانات وهمية Mock)

### الخطوة 3: `app.ts` + `app.html` — لوحة القيادة

```typescript
// src/app/app.ts
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
```

```html
<!-- src/app/app.html -->
<app-header />

<main class="main-content">
  <router-outlet />
</main>

<app-footer />
```

**ماذا يحدث هنا؟**
- `<app-header />` = الشريط العلوي (يظهر دائماً)
- `<router-outlet />` = **مكان عرض الصفحة الحالية** — مثل شاشة في إطار ثابت
- `<app-footer />` = الشريط السفلي (يظهر دائماً)

> **تشبيه:** `<router-outlet />` مثل إطار صورة على الحائط. الإطار ثابت (Header + Footer)، لكن الصورة بداخله تتغير حسب الصفحة التي تزورها.

### الخطوة 4: `app.routes.ts` — اختيار الطريق

```typescript
// src/app/app.routes.ts
export const routes: Routes = [
  {
    path: 'login',
    loadChildren: () =>
      import('./features/auth/auth.routes').then((m) => m.authRoutes),
  },
  {
    path: 'contacts',
    loadChildren: () =>
      import('./features/contacts/contacts.routes').then((m) => m.contactsRoutes),
    canActivate: [authGuard],   // ← حارس: لازم تكون مسجّل دخول!
  },
  { path: '', redirectTo: 'contacts', pathMatch: 'full' },
  { path: '**', redirectTo: 'contacts' },
];
```

**ماذا يحدث هنا؟**
- لو كتبت `/login` في المتصفح ← تظهر صفحة تسجيل الدخول
- لو كتبت `/contacts` ← تظهر قائمة جهات الاتصال (بشرط تسجيل الدخول)
- لو كتبت أي شيء ثاني (مثل `/xyz`) ← يحوّلك تلقائياً لـ `/contacts`

---

## 5 — نظام التوجيه (Routing)

### التشبيه: خريطة طرق المدينة

تخيّل أن التطبيق مدينة صغيرة، وكل صفحة هي مبنى فيها. نظام التوجيه (Router) هو **خريطة الطرق** التي تخبرك كيف تصل لكل مبنى.

### خريطة المسارات الكاملة

| المسار | الصفحة | الحماية | الوصف |
|---|---|---|---|
| `/login` | Login | بدون حماية | صفحة تسجيل الدخول |
| `/contacts` | ContactList | تسجيل الدخول مطلوب | قائمة جهات الاتصال |
| `/contacts/new` | ContactAdd | تسجيل الدخول + صلاحية مدير | إضافة جهة اتصال جديدة |
| `/contacts/:id` | ContactDetail | تسجيل الدخول مطلوب | تفاصيل جهة اتصال محددة |
| `/contacts/:id/edit` | ContactEdit | تسجيل الدخول + صلاحية مدير | تعديل جهة اتصال |

> **ملاحظة:** `:id` يعني رقم متغير. مثلاً `/contacts/1` يعرض جهة الاتصال رقم 1، و `/contacts/2` يعرض رقم 2.

### مسارات جهات الاتصال بالتفصيل

```typescript
// src/app/features/contacts/contacts.routes.ts
export const contactsRoutes: Routes = [
  {
    path: '',                    // /contacts
    loadComponent: () =>
      import('./pages/contact-list/contact-list').then((m) => m.ContactList),
  },
  {
    path: 'new',                 // /contacts/new
    loadComponent: () =>
      import('./pages/contact-add/contact-add').then((m) => m.ContactAdd),
    canActivate: [roleGuard(Role.ADMIN)],      // فقط المدير!
    canDeactivate: [unsavedChangesGuard],       // تحذير لو في تغييرات غير محفوظة
  },
  {
    path: ':id',                 // /contacts/1, /contacts/2, ...
    loadComponent: () =>
      import('./pages/contact-detail/contact-detail').then((m) => m.ContactDetail),
  },
  {
    path: ':id/edit',            // /contacts/1/edit, /contacts/2/edit, ...
    loadComponent: () =>
      import('./pages/contact-edit/contact-edit').then((m) => m.ContactEdit),
    canActivate: [roleGuard(Role.ADMIN)],
    canDeactivate: [unsavedChangesGuard],
  },
];
```

### Lazy Loading — التحميل الكسول

**التشبيه:** تخيّل أنك في مكتبة ضخمة. بدل ما تحمل كل الكتب دفعة واحدة لمكتبك (ثقيل وبطيء!)، تجيب فقط الكتاب الذي تحتاجه الآن.

`loadComponent` يعني: **لا تحمّل هذا المكون حتى يحتاجه المستخدم فعلاً**. هذا يجعل التطبيق أسرع لأنه يحمّل فقط ما يحتاجه.

```typescript
// ❌ بدون Lazy Loading — يتحمل كل شيء دفعة واحدة
{ path: 'new', component: ContactAdd }

// ✅ مع Lazy Loading — يتحمل فقط عند الحاجة
{ path: 'new', loadComponent: () => import('./pages/contact-add/contact-add').then(m => m.ContactAdd) }
```

### الحراس (Guards) — حراس الأمن على الأبواب

**التشبيه:** كل مسار عليه **حارس أمن** يتحقق من هويتك قبل ما يسمح لك بالدخول.

#### حارس المصادقة (Auth Guard) — "هل أنت مسجّل دخول؟"

```typescript
// src/app/core/guards/auth.guard.ts
export const authGuard: CanActivateFn = (route, state) => {
  const authState = inject(AuthStateService);
  const router = inject(Router);

  if (authState.currentUser()) {    // لو في مستخدم مسجّل
    return true;                     // ← اسمح بالدخول
  }

  return router.createUrlTree(['/login'], {    // ← حوّله لصفحة تسجيل الدخول
    queryParams: { returnUrl: state.url },     //    واحفظ الرابط ليرجع بعد التسجيل
  });
};
```

**كيف يعمل؟**
1. المستخدم يحاول الدخول لـ `/contacts`
2. الحارس يسأل: "مَن أنت؟"
3. لو مسجّل دخول → يسمح بالدخول
4. لو مش مسجّل → يحوّله لصفحة الدخول مع حفظ الرابط الأصلي

#### حارس الصلاحيات (Role Guard) — "هل أنت مدير؟"

```typescript
// src/app/core/guards/role.guard.ts
export function roleGuard(requiredRole: Role): CanActivateFn {
  return () => {
    const authState = inject(AuthStateService);
    const router = inject(Router);

    if (authState.currentUser()?.role === requiredRole) {
      return true;                              // ← الصلاحية مطابقة، ادخل
    }

    return router.createUrlTree(['/contacts']);  // ← ارجع للقائمة
  };
}
```

**كيف يُستخدم؟**
```typescript
canActivate: [roleGuard(Role.ADMIN)]   // فقط المدير يقدر يدخل
```

#### حارس التغييرات غير المحفوظة — "عندك تغييرات لم تحفظها!"

```typescript
// src/app/core/guards/unsaved-changes.guard.ts
export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
  if (component.hasUnsavedChanges()) {
    return window.confirm('You have unsaved changes. Are you sure you want to leave?');
  }
  return true;
};
```

**تشبيه:** لما تكتب رسالة طويلة في الواتساب وتضغط "رجوع" بالغلط، يسألك: "هل تريد تجاهل الرسالة؟". هذا الحارس يعمل نفس الشيء.

---

## 6 — الموديلات (Models) — تعريف شكل البيانات

### التشبيه: استمارة تعبئة معلومات

لما تروح بنك أو مستشفى، يعطونك **استمارة** فيها حقول محددة لازم تعبّيها (الاسم، الرقم، العنوان...). الموديل (Model) في البرمجة هو نفس الشيء — يحدد **شكل البيانات** التي نتعامل معها.

### موديل جهة الاتصال (Contact)

```typescript
// src/app/features/contacts/models/contact.model.ts
export interface Contact {
  id: string;            // المعرّف الفريد — مثل رقم الهوية
  firstName: string;     // الاسم الأول — مطلوب
  lastName: string;      // اسم العائلة — مطلوب
  email: string;         // البريد الإلكتروني — مطلوب
  phone: string;         // رقم الهاتف
  notes?: string;        // ملاحظات — اختياري (لاحظ علامة ?)
  createdAt: Date;       // تاريخ الإنشاء — يُملأ تلقائياً
  updatedAt: Date;       // تاريخ آخر تعديل — يتحدث تلقائياً
}
```

> **ملاحظة:** `?` بعد اسم الحقل يعني أنه **اختياري** (optional). يعني ممكن تعبّيه أو لا.

### موديل المستخدم (User)

```typescript
// src/app/features/auth/models/user.model.ts
export interface User {
  id: string;            // معرّف المستخدم
  email: string;         // البريد الإلكتروني
  firstName: string;     // الاسم الأول
  lastName: string;      // اسم العائلة
  role: Role;            // الصلاحية (مدير أو مستخدم عادي)
}
```

### موديل الصلاحيات (Role)

```typescript
// src/app/features/auth/models/role.model.ts
export enum Role {
  ADMIN = 'ADMIN',   // مدير — يقدر يعمل كل شيء
  USER = 'USER',     // مستخدم عادي — يقدر يشوف فقط
}
```

> **ما هو `enum`؟** هو قائمة خيارات محددة. مثل ما في اللغة العربية "مذكر أو مؤنث" فقط — لا يوجد خيار ثالث. هنا الصلاحية إما `ADMIN` أو `USER` فقط.

### ماذا يحدث لو تلاعبنا بالمتغيرات؟

**سؤال:** ماذا لو حذفنا حقل `email` من موديل `Contact`؟

```typescript
// ❌ لو حذفنا email
export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  // email: string;    ← حذفناه!
  phone: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

**الجواب:** TypeScript سيُظهر أخطاء في كل مكان يستخدم `contact.email`:
- نموذج الإدخال (ContactForm) — لأنه يحاول قراءة `email`
- بطاقة جهة الاتصال (ContactCard) — لأنها تعرض `email`
- صفحة التفاصيل (ContactDetail) — لأنها تعرض `email`

هذا هو جمال TypeScript — يمنعك من ارتكاب أخطاء قبل ما يعرف المستخدم!

**سؤال:** ماذا لو أضفنا صلاحية جديدة مثل `MODERATOR`؟

```typescript
export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER',
  MODERATOR = 'MODERATOR',    // ← جديد!
}
```

**الجواب:** الإضافة نفسها لن تسبب أخطاء، لكن الـ `MODERATOR` لن يملك أي صلاحية إضافية لأن الحراس تتحقق فقط من `Role.ADMIN`. ستحتاج لتعديل الحراس والمكونات لدعم الصلاحية الجديدة.

---

## 7 — طبقة الخدمات (Services) — المحرك الخفي

### التشبيه: مطعم كامل

تخيّل مطعماً:
- **القائمة** (Menu) = الخدمة المجردة (Abstract Service) — تقول "عندنا برجر وبيتزا" لكن لا تطبخ
- **المطبخ** (Kitchen) = خدمة المحاكاة (Mock Service) — الذي يطبخ فعلاً
- **النادل** (Waiter) = خدمة الحالة (State Service) — الذي يوصل الطلبات بين الزبون والمطبخ

### الطبقة 1: الخدمة المجردة (Abstract) — العقد / القائمة

```typescript
// src/app/core/api/contact-api.service.ts
export abstract class ContactApiService {
  abstract getAll(): Observable<Contact[]>;                   // جيب كل جهات الاتصال
  abstract getById(id: string): Observable<Contact>;          // جيب جهة اتصال بالـ id
  abstract create(data: ...): Observable<Contact>;            // أنشئ جهة اتصال جديدة
  abstract update(id: string, data: ...): Observable<Contact>; // عدّل جهة اتصال
  abstract delete(id: string): Observable<void>;              // احذف جهة اتصال
}
```

**لماذا `abstract`؟** لأنها **عقد** فقط — تقول "أي خدمة تدّعي أنها خدمة جهات اتصال، لازم توفر هذه العمليات الخمس". لكنها لا تنفّذ أي شيء.

**الفائدة:** لاحقاً، لما نريد ربط التطبيق بسيرفر حقيقي، نكتب خدمة جديدة تنفّذ نفس العقد. لا نحتاج تعديل أي كود ثاني!

### الطبقة 2: خدمة المحاكاة (Mock) — المطبخ

```typescript
// src/app/core/api/mock/mock-contact-api.service.ts
const MOCK_CONTACTS: Contact[] = [
  {
    id: '1',
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice.johnson@example.com',
    phone: '(555) 123-4567',
    notes: 'Met at the Angular conference.',
    createdAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-15'),
  },
  // ... المزيد من البيانات الوهمية
];

const SIMULATED_DELAY = 300;  // تأخير 300ms — يحاكي سرعة السيرفر الحقيقي

@Injectable()
export class MockContactApiService extends ContactApiService {
  private contacts: Contact[] = [...MOCK_CONTACTS];
  private nextId = 4;

  // جلب الكل
  getAll(): Observable<Contact[]> {
    return of([...this.contacts]).pipe(delay(SIMULATED_DELAY));
  }

  // جلب بالمعرّف
  getById(id: string): Observable<Contact> {
    const contact = this.contacts.find((c) => c.id === id);
    if (!contact) {
      return throwError(() => new Error(`Contact with id ${id} not found`));
    }
    return of({ ...contact }).pipe(delay(SIMULATED_DELAY));
  }

  // إنشاء جديد
  create(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Observable<Contact> {
    const now = new Date();
    const newContact: Contact = {
      ...data,
      id: String(this.nextId++),   // توليد id جديد
      createdAt: now,
      updatedAt: now,
    };
    this.contacts = [...this.contacts, newContact];
    return of(newContact).pipe(delay(SIMULATED_DELAY));
  }

  // تعديل
  update(id: string, data: ...): Observable<Contact> {
    const index = this.contacts.findIndex((c) => c.id === id);
    if (index === -1) {
      return throwError(() => new Error(`Contact with id ${id} not found`));
    }
    const updated: Contact = {
      ...this.contacts[index],
      ...data,
      updatedAt: new Date(),
    };
    this.contacts[index] = updated;
    return of(updated).pipe(delay(SIMULATED_DELAY));
  }

  // حذف
  delete(id: string): Observable<void> {
    this.contacts = this.contacts.filter((c) => c.id !== id);
    return of(undefined as void).pipe(delay(SIMULATED_DELAY));
  }
}
```

> **ما معنى `Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>`؟**
> يعني: "أعطني كل حقول Contact **ما عدا** id و createdAt و updatedAt". لأن هذه الحقول يولّدها النظام تلقائياً — المستخدم لا يدخلها يدوياً.

> **ما معنى `delay(300)`؟**
> تأخير صناعي 300 ميلي ثانية يحاكي تأخير السيرفر الحقيقي. بدونه، كل شيء يظهر فوراً وما نقدر نختبر حالة التحميل (Loading).

### الطبقة 3: خدمة الحالة (State) — النادل

```typescript
// src/app/state/contact-state.service.ts
@Injectable({ providedIn: 'root' })
export class ContactStateService {
  private readonly api = inject(ContactApiService);

  // الحالة — مثل ذاكرة قصيرة المدى
  private contactsSignal = signal<Contact[]>([]);     // قائمة جهات الاتصال
  private loadingSignal = signal(false);              // هل نحمّل البيانات الآن؟

  // نسخ للقراءة فقط — أي مكون يقدر يقرأها لكن لا يعدّلها
  readonly contacts = this.contactsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();

  // تحميل جهات الاتصال
  loadContacts(): void {
    this.loadingSignal.set(true);            // ← نبدأ التحميل
    this.api.getAll().pipe(
      finalize(() => this.loadingSignal.set(false))  // ← انتهى التحميل (نجاح أو فشل)
    ).subscribe((contacts) => {
      this.contactsSignal.set(contacts);     // ← نخزّن البيانات
    });
  }

  // إضافة جهة اتصال
  addContact(data: ...): Observable<Contact> {
    return this.api.create(data).pipe(
      tap((contact) => {
        // نضيف الجديد للقائمة الحالية بدون إعادة تحميل الكل
        this.contactsSignal.update(current => [...current, contact]);
      })
    );
  }

  // تعديل جهة اتصال
  updateContact(id: string, data: ...): Observable<Contact> {
    return this.api.update(id, data).pipe(
      tap((updated) => {
        // نستبدل القديم بالجديد في القائمة
        this.contactsSignal.update(current =>
          current.map((c) => (c.id === id ? updated : c))
        );
      })
    );
  }

  // حذف جهة اتصال
  deleteContact(id: string): Observable<void> {
    return this.api.delete(id).pipe(
      tap(() => {
        // نحذفه من القائمة
        this.contactsSignal.update(current =>
          current.filter((c) => c.id !== id)
        );
      })
    );
  }
}
```

> **ما هو Signal؟** هو طريقة Angular الحديثة لتخزين البيانات المتغيرة. لما تتغير القيمة، كل مكان يستخدمها يتحدث تلقائياً.
>
> - `signal(false)` — أنشئ إشارة بقيمة ابتدائية `false`
> - `.set(true)` — غيّر القيمة إلى `true`
> - `.update(fn)` — غيّر القيمة بناءً على القيمة الحالية
> - `.asReadonly()` — أعطني نسخة للقراءة فقط (لا أحد يعدّلها من الخارج)

### ربط الطبقات ببعض — الموصّلات (Providers)

```typescript
// src/app/core/api/providers.ts
export const apiProviders: Provider[] = [
  { provide: AuthApiService, useClass: MockAuthApiService },
  { provide: ContactApiService, useClass: MockContactApiService },
];
```

**ماذا يحدث هنا؟**
- "لما أي كود يطلب `ContactApiService`، أعطيه `MockContactApiService`"
- لاحقاً، لربط سيرفر حقيقي، نغيّر سطر واحد:
  ```typescript
  { provide: ContactApiService, useClass: RealContactApiService }
  ```

### خدمة المصادقة (Auth)

نفس النمط يتكرر مع تسجيل الدخول:

```typescript
// src/app/core/api/mock/mock-auth-api.service.ts
const MOCK_USERS: (User & { password: string })[] = [
  { id: '1', email: 'admin@example.com', password: 'password', role: Role.ADMIN,
    firstName: 'Admin', lastName: 'User' },
  { id: '2', email: 'user@example.com', password: 'password', role: Role.USER,
    firstName: 'Regular', lastName: 'User' },
];
```

```typescript
// src/app/state/auth-state.service.ts
@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private currentUserSignal = signal<User | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === Role.ADMIN);
  readonly displayName = computed(() => {
    const user = this.currentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });

  login(email: string, password: string): Observable<User> {
    return this.api.login(email, password).pipe(
      tap((user) => this.currentUserSignal.set(user))
    );
  }

  logout(): void {
    this.currentUserSignal.set(null);
    this.api.logout().subscribe();
  }
}
```

> **ما هو `computed`؟** إشارة محسوبة تعتمد على إشارات أخرى. مثل خلية في Excel تحتوي على معادلة — تتحدث تلقائياً لما تتغير الخلايا التي تعتمد عليها.
>
> مثال: `isAdmin` يعتمد على `currentUser`. لما يسجّل المستخدم دخول، `currentUser` تتغير، فـ `isAdmin` تتحدث تلقائياً.

---

## 8 — المكونات (Components) — واجهة المستخدم

### ما هو المكوّن (Component)؟

**التشبيه: قطعة ليغو**

كل مكوّن هو قطعة ليغو مستقلة تتكون من ثلاثة أجزاء:

| الجزء | الملف | الوظيفة |
|---|---|---|
| القالب (Template) | `.html` | ما يراه المستخدم — الشكل |
| المنطق (Logic) | `.ts` | ما يحدث عند الضغط على الأزرار — العقل |
| التصميم (Style) | `.scss` | الألوان والأبعاد — الجمال |

### المكون 1: Header — الشريط العلوي (الإطار العام)

**الوظيفة:** يظهر في أعلى كل صفحة. يعرض اسم التطبيق، روابط التنقل، اسم المستخدم، وزر تسجيل الخروج.

```typescript
// src/app/core/layout/header/header.ts
export class Header {
  private authState = inject(AuthStateService);
  private router = inject(Router);

  readonly currentUser = this.authState.currentUser;
  readonly isLoggedIn = this.authState.isLoggedIn;
  readonly isAdmin = this.authState.isAdmin;
  readonly displayName = this.authState.displayName;

  logout(): void {
    this.authState.logout();
    this.router.navigate(['/login']);
  }
}
```

```html
<!-- src/app/core/layout/header/header.html -->
<header class="header">
  <div class="header__container">
    <a routerLink="/" class="header__logo">Contact Manager</a>

    @if (isLoggedIn()) {
      <nav class="header__nav">
        <a routerLink="/contacts" routerLinkActive="active" class="header__link">
          Contacts
        </a>
        @if (isAdmin()) {
          <a routerLink="/contacts/new" routerLinkActive="active"
             class="header__link header__link--add">
            + Add Contact
          </a>
        }
      </nav>

      <div class="header__user">
        <span class="header__user-name">{{ displayName() }}</span>
        <span class="header__role-badge" [class.header__role-badge--admin]="isAdmin()">
          {{ currentUser()?.role }}
        </span>
        <button class="header__logout" (click)="logout()">Logout</button>
      </div>
    } @else {
      <nav class="header__nav">
        <a routerLink="/login" routerLinkActive="active" class="header__link">Login</a>
      </nav>
    }
  </div>
</header>
```

**ملاحظات مهمة:**
- `@if (isLoggedIn())` — التحكم في الظهور: لو المستخدم مسجّل دخول، اعرض القائمة كاملة. لو لا، اعرض فقط رابط Login.
- `@if (isAdmin())` — رابط "إضافة جهة اتصال" يظهر فقط للمدير.
- `routerLinkActive="active"` — يضيف كلاس `active` تلقائياً للرابط الحالي (لتلوينه مثلاً).
- `(click)="logout()"` — لما يضغط على الزر، نفّذ دالة `logout()`.

### المكون 2: Footer — الشريط السفلي

```typescript
// src/app/core/layout/footer/footer.ts
export class Footer {
  currentYear = new Date().getFullYear();
}
```

```html
<!-- src/app/core/layout/footer/footer.html -->
<footer class="footer">
  <p>&copy; {{ currentYear }} Contact Manager. Keep coding, keep learning — by Ahmad Hamad.</p>
</footer>
```

مكوّن بسيط جداً — يعرض حقوق النشر مع السنة الحالية.

### المكون 3: Login — صفحة تسجيل الدخول

```typescript
// src/app/features/auth/pages/login/login.ts
export class Login {
  loginForm: FormGroup;
  errorMessage = signal<string | null>(null);
  loading = signal(false);

  constructor(
    private fb: FormBuilder,
    private authState: AuthStateService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();   // أظهر كل أخطاء التحقق
      return;
    }

    this.errorMessage.set(null);
    this.loading.set(true);

    const { email, password } = this.loginForm.value;
    this.authState.login(email, password).subscribe({
      next: () => {
        this.loading.set(false);
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/contacts';
        this.router.navigateByUrl(returnUrl);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err.message);
      },
    });
  }
}
```

**تدفق تسجيل الدخول:**
1. المستخدم يكتب الإيميل وكلمة السر
2. يضغط "Sign In"
3. `onSubmit()` تُفعّل
4. لو النموذج فيه أخطاء (إيميل فارغ مثلاً) → أظهر الأخطاء وتوقف
5. لو النموذج سليم → أرسل البيانات لـ `authState.login()`
6. لو الدخول ناجح → حوّله لصفحة جهات الاتصال (أو الصفحة التي كان يحاول الوصول لها)
7. لو فشل (كلمة سر خاطئة) → اعرض رسالة الخطأ

### المكون 4: ContactList — قائمة جهات الاتصال

```typescript
// src/app/features/contacts/pages/contact-list/contact-list.ts
export class ContactList implements OnInit {
  readonly contacts = inject(ContactStateService).contacts;
  readonly loading = inject(ContactStateService).loading;

  showDeleteDialog = signal(false);
  contactToDelete = signal<Contact | null>(null);
  notification = signal<{ message: string; type: 'success' | 'error' } | null>(null);

  readonly isAdmin = inject(AuthStateService).isAdmin;

  constructor(private contactState: ContactStateService) {}

  ngOnInit(): void {
    this.contactState.loadContacts();   // ← حمّل البيانات عند فتح الصفحة
  }

  onDeleteRequested(contact: Contact): void {
    this.contactToDelete.set(contact);
    this.showDeleteDialog.set(true);    // ← اعرض نافذة التأكيد
  }

  onDeleteConfirmed(): void {
    const contact = this.contactToDelete();
    if (!contact) return;

    this.showDeleteDialog.set(false);
    this.contactState.deleteContact(contact.id).subscribe({
      next: () => {
        this.showNotification(`${contact.firstName} ${contact.lastName} has been deleted.`, 'success');
      },
      error: () => {
        this.showNotification('Failed to delete contact. Please try again.', 'error');
      },
    });
    this.contactToDelete.set(null);
  }
}
```

```html
<!-- src/app/features/contacts/pages/contact-list/contact-list.html (مختصر) -->
@if (loading()) {
  <div class="loading">Loading contacts...</div>
} @else {
  @if (contacts(); as contacts) {
    @if (contacts.length === 0) {
      <div class="empty-state">
        <h2>No contacts yet</h2>
      </div>
    } @else {
      <div class="contact-grid">
        @for (contact of contacts; track contact.id) {
          <app-contact-card
            [contact]="contact"
            (deleteRequested)="onDeleteRequested($event)"
          />
        }
      </div>
    }
  }
}
```

**ملاحظات مهمة:**
- `@for (contact of contacts; track contact.id)` — حلقة تكرار تعرض بطاقة لكل جهة اتصال. `track contact.id` يساعد Angular على تحديد أي عنصر تغيّر بدل إعادة رسم الكل.
- `[contact]="contact"` — تمرير البيانات للمكون الفرعي (Input)
- `(deleteRequested)="onDeleteRequested($event)"` — استقبال أحداث من المكون الفرعي (Output)

### المكون 5: ContactCard — بطاقة جهة الاتصال

```typescript
// src/app/features/contacts/components/contact-card/contact-card.ts
export class ContactCard {
  readonly contact = input.required<Contact>();    // بيانات جهة الاتصال — مطلوبة
  readonly deleteRequested = output<Contact>();    // حدث طلب الحذف

  readonly isAdmin = inject(AuthStateService).isAdmin;

  onDelete(): void {
    this.deleteRequested.emit(this.contact());     // أرسل الحدث للمكون الأب
  }
}
```

```html
<!-- src/app/features/contacts/components/contact-card/contact-card.html -->
<div class="card">
  <div class="card__header">
    <a [routerLink]="['/contacts', contact().id]" class="card__name">
      {{ contact().firstName }} {{ contact().lastName }}
    </a>
  </div>

  <div class="card__body">
    <p class="card__field">
      <span class="card__label">Email:</span>
      <span class="card__value">{{ contact().email }}</span>
    </p>
    <p class="card__field">
      <span class="card__label">Phone:</span>
      <span class="card__value">{{ contact().phone }}</span>
    </p>
  </div>

  @if (isAdmin()) {
    <div class="card__actions">
      <a [routerLink]="['/contacts', contact().id, 'edit']" class="btn btn--outline">Edit</a>
      <button class="btn btn--danger" (click)="onDelete()">Delete</button>
    </div>
  }
</div>
```

**ملاحظة:** أزرار التعديل والحذف تظهر فقط للمدير (`@if (isAdmin())`).

### المكون 6: ContactDetail — صفحة تفاصيل جهة الاتصال

```typescript
// src/app/features/contacts/pages/contact-detail/contact-detail.ts
export class ContactDetail implements OnInit {
  contact = signal<Contact | undefined>(undefined);
  loading = signal(true);
  showDeleteDialog = signal(false);

  readonly isAdmin = inject(AuthStateService).isAdmin;

  ngOnInit(): void {
    this.route.paramMap
      .pipe(switchMap((params) => this.contactState.getContactById(params.get('id')!)))
      .subscribe((contact) => {
        this.contact.set(contact);
        this.loading.set(false);
      });
  }
}
```

**ماذا يحدث هنا؟**
1. `this.route.paramMap` — يراقب الـ URL ويستخرج الـ `id` منه
2. `switchMap` — يستخدم هذا الـ `id` لجلب تفاصيل جهة الاتصال من الخدمة
3. `.subscribe` — لما تصل البيانات، يخزّنها في الـ signal

### المكون 7: ContactAdd — إضافة جهة اتصال جديدة

```typescript
// src/app/features/contacts/pages/contact-add/contact-add.ts
export class ContactAdd implements HasUnsavedChanges {
  @ViewChild(ContactForm) formComponent!: ContactForm;

  hasUnsavedChanges(): boolean {
    return this.formComponent?.isDirty ?? false;
  }

  onFormSubmitted(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): void {
    this.contactState.addContact(data).subscribe((contact) => {
      this.formComponent.markAsPristine();               // ← علّمه أنه محفوظ
      this.router.navigate(['/contacts', contact.id]);   // ← انتقل لصفحة التفاصيل
    });
  }
}
```

**ملاحظة:** `HasUnsavedChanges` = واجهة يطلبها حارس التغييرات غير المحفوظة. لما يحاول المستخدم المغادرة والنموذج فيه تعديلات، يظهر تحذير.

### المكون 8: ContactEdit — تعديل جهة اتصال

```typescript
// src/app/features/contacts/pages/contact-edit/contact-edit.ts
export class ContactEdit implements OnInit, HasUnsavedChanges {
  @ViewChild(ContactForm) formComponent!: ContactForm;
  contact = signal<Contact | undefined>(undefined);

  ngOnInit(): void {
    this.route.paramMap
      .pipe(switchMap((params) => this.contactState.getContactById(params.get('id')!)))
      .subscribe((contact) => {
        if (contact) {
          this.contact.set(contact);     // ← وجدنا جهة الاتصال، املأ النموذج
        } else {
          this.router.navigate(['/contacts']);  // ← ما وجدناها، ارجع للقائمة
        }
      });
  }

  onFormSubmitted(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): void {
    const c = this.contact();
    if (!c) return;

    this.contactState.updateContact(c.id, data).subscribe(() => {
      this.formComponent.markAsPristine();
      this.router.navigate(['/contacts', c.id]);
    });
  }
}
```

### المكون 9: ContactForm — النموذج المشترك

هذا المكون يُستخدم في **صفحتين**: الإضافة والتعديل. (شرح مفصّل في القسم 9)

### المكون 10: ConfirmDialog — نافذة تأكيد الحذف

```typescript
// src/app/shared/components/confirm-dialog/confirm-dialog.ts
export class ConfirmDialog {
  readonly title = input<string>('Confirm');
  readonly message = input<string>('Are you sure?');
  readonly confirmLabel = input<string>('Confirm');
  readonly cancelLabel = input<string>('Cancel');

  readonly confirmed = output<void>();
  readonly cancelled = output<void>();

  onConfirm(): void { this.confirmed.emit(); }
  onCancel(): void { this.cancelled.emit(); }
}
```

```html
<!-- src/app/shared/components/confirm-dialog/confirm-dialog.html -->
<div class="dialog-backdrop" (click)="onCancel()">
  <div class="dialog-panel" (click)="$event.stopPropagation()">
    <h3 class="dialog-title">{{ title() }}</h3>
    <p class="dialog-message">{{ message() }}</p>
    <div class="dialog-actions">
      <button class="btn btn--outline" (click)="onCancel()">{{ cancelLabel() }}</button>
      <button class="btn btn--danger" (click)="onConfirm()">{{ confirmLabel() }}</button>
    </div>
  </div>
</div>
```

**ملاحظة:** `(click)="$event.stopPropagation()"` — يمنع إغلاق النافذة عند الضغط داخلها. الضغط على الخلفية المعتمة فقط يُغلقها.

### المكون 11: ValidationMessage — رسالة خطأ التحقق

```typescript
// src/app/shared/components/validation-message/validation-message.ts
export class ValidationMessage {
  readonly control = input.required<AbstractControl>();
  readonly label = input<string>('Field');

  get errorMessage(): string | null {
    const ctrl = this.control();
    if (!ctrl || !ctrl.errors || !ctrl.touched) return null;

    if (ctrl.errors['required'])  return `${this.label()} is required.`;
    if (ctrl.errors['email'])     return `Please enter a valid email address.`;
    if (ctrl.errors['minlength']) {
      const min = ctrl.errors['minlength'].requiredLength;
      return `${this.label()} must be at least ${min} characters.`;
    }
    if (ctrl.errors['maxlength']) {
      const max = ctrl.errors['maxlength'].requiredLength;
      return `${this.label()} must be no more than ${max} characters.`;
    }
    return null;
  }
}
```

**ملاحظة:** رسالة الخطأ تظهر **فقط** لما المستخدم يلمس الحقل (`touched`) ويكون فيه خطأ. لو الحقل لسه ما انلمس، لا نزعج المستخدم بأخطاء.

---

## 9 — النماذج والتحقق (Forms & Validation)

### التشبيه: استمارة ذكية

تخيّل استمارة تعبئة بيانات ورقية. الاستمارة العادية ما تتحقق من أي شيء — تقدر تكتب أي شيء في أي مكان. لكن **الاستمارة الذكية** (Reactive Form):
- تمنعك من إرسالها لو حقل مطلوب فارغ
- تتحقق من صحة الإيميل
- تخبرك بالأخطاء فوراً أثناء الكتابة
- تتذكر إذا عدّلت شيء ولم تحفظه

### نموذج جهة الاتصال بالتفصيل

```typescript
// src/app/features/contacts/components/contact-form/contact-form.ts
export class ContactForm implements OnInit {
  readonly initialData = input<Contact | null>(null);     // بيانات أولية (للتعديل)
  readonly formSubmitted = output<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>();

  contactForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName:  ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email:     ['', [Validators.required, Validators.email]],
      phone:     ['', [Validators.maxLength(20)]],
      notes:     ['', [Validators.maxLength(500)]],
    });

    const data = this.initialData();
    if (data) {
      this.contactForm.patchValue({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        notes: data.notes ?? '',
      });
      this.contactForm.markAsPristine();   // لا تعتبره "معدّل" — هذه القيم الأصلية
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();  // أظهر كل الأخطاء دفعة واحدة
      return;
    }
    this.formSubmitted.emit(this.contactForm.getRawValue());
  }
}
```

### قواعد التحقق لكل حقل

| الحقل | القواعد | الرسالة عند الخطأ |
|---|---|---|
| `firstName` | مطلوب، حد أدنى 2 حرف، حد أقصى 50 حرف | "First name is required." / "First name must be at least 2 characters." |
| `lastName` | مطلوب، حد أدنى 2 حرف، حد أقصى 50 حرف | "Last name is required." / "Last name must be at least 2 characters." |
| `email` | مطلوب، لازم يكون صيغة إيميل صحيحة | "Email is required." / "Please enter a valid email address." |
| `phone` | اختياري، حد أقصى 20 حرف | "Phone must be no more than 20 characters." |
| `notes` | اختياري، حد أقصى 500 حرف | "Notes must be no more than 500 characters." |

### ماذا يحدث عند تغيير قواعد التحقق؟ (التلاعب بالمتغيرات)

**سؤال:** ماذا لو غيّرنا الحد الأدنى لـ `firstName` من 2 إلى 5؟

```typescript
// قبل
firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],

// بعد
firstName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(50)]],
```

**الجواب:** الآن أي اسم أقل من 5 حروف (مثل "Ali" أو "Omar") سيُرفض. رسالة الخطأ ستقول: "First name must be at least 5 characters."

**سؤال:** ماذا لو أزلنا `Validators.required` من `email`؟

```typescript
// قبل
email: ['', [Validators.required, Validators.email]],

// بعد
email: ['', [Validators.email]],
```

**الجواب:** الآن الإيميل اختياري. المستخدم يقدر يتركه فارغ. لكن لو كتب شيء، لازم يكون إيميل صحيح.

### القالب (Template) — ما يراه المستخدم

```html
<!-- src/app/features/contacts/components/contact-form/contact-form.html -->
<form class="form" [formGroup]="contactForm" (ngSubmit)="onSubmit()">
  <div class="form__group">
    <label class="form__label" for="firstName">First Name *</label>
    <input class="form__input" id="firstName" formControlName="firstName"
           placeholder="Enter first name" />
    <app-validation-message
      [control]="contactForm.controls['firstName']"
      label="First name"
    />
  </div>

  <!-- ... باقي الحقول بنفس النمط ... -->

  <div class="form__actions">
    <button type="submit" class="btn btn--primary">
      {{ initialData() ? 'Update Contact' : 'Add Contact' }}
    </button>
  </div>
</form>
```

**ملاحظات:**
- `[formGroup]="contactForm"` — يربط النموذج بالكائن في TypeScript
- `formControlName="firstName"` — يربط الحقل بالتحكم المقابل
- `(ngSubmit)="onSubmit()"` — لما يُرسل النموذج (بالضغط على الزر أو Enter)
- `{{ initialData() ? 'Update Contact' : 'Add Contact' }}` — نص الزر يتغير حسب الوضع (إضافة أو تعديل)

---

## 10 — نظام الصلاحيات (Authorization)

### الفرق بين ADMIN و USER

| العملية | ADMIN (مدير) | USER (مستخدم عادي) |
|---|---|---|
| عرض قائمة جهات الاتصال | نعم | نعم |
| عرض تفاصيل جهة اتصال | نعم | نعم |
| إضافة جهة اتصال جديدة | نعم | لا |
| تعديل جهة اتصال | نعم | لا |
| حذف جهة اتصال | نعم | لا |
| رابط "+ Add Contact" في الهيدر | يظهر | لا يظهر |
| أزرار Edit/Delete في البطاقة | تظهر | لا تظهر |

### كيف يعمل النظام؟ ثلاث طبقات حماية:

**الطبقة 1: الحراس (Guards) — على مستوى المسارات**

```typescript
// /contacts/new و /contacts/:id/edit — فقط للمدير
canActivate: [roleGuard(Role.ADMIN)]
```

لو مستخدم عادي حاول الذهاب لـ `/contacts/new` مباشرة في شريط العنوان، الحارس يمنعه ويحوّله لـ `/contacts`.

**الطبقة 2: إخفاء العناصر — على مستوى الواجهة**

```html
@if (isAdmin()) {
  <a routerLink="/contacts/new" class="btn btn--primary">+ Add Contact</a>
}
```

المستخدم العادي لا يرى زر "إضافة" أصلاً، فلا يحتاج يضغط عليه.

**الطبقة 3: خدمة الحالة — على مستوى البيانات**

`AuthStateService` يوفر إشارة `isAdmin` يقدر أي مكون يستخدمها:

```typescript
readonly isAdmin = computed(() => this.currentUser()?.role === Role.ADMIN);
```

### بيانات تسجيل الدخول للتجربة

| الدور | الإيميل | كلمة السر |
|---|---|---|
| مدير (ADMIN) | `admin@example.com` | `password` |
| مستخدم عادي (USER) | `user@example.com` | `password` |

### ماذا يحدث لو غيّرنا الصلاحية؟ (التلاعب بالمتغيرات)

**سؤال:** ماذا لو غيّرنا صلاحية حارس صفحة الإضافة من `ADMIN` إلى `USER`؟

```typescript
// قبل
canActivate: [roleGuard(Role.ADMIN)],

// بعد
canActivate: [roleGuard(Role.USER)],
```

**الجواب:** الآن المستخدم العادي فقط يقدر يدخل صفحة الإضافة، والمدير لا يقدر! (لأن الحارس يتحقق من التطابق التام). هذا طبعاً سلوك غير منطقي، لكنه يوضح كيف يعمل الحارس.

**سؤال:** ماذا لو حذفنا `@if (isAdmin())` من بطاقة جهة الاتصال؟

```html
<!-- قبل -->
@if (isAdmin()) {
  <div class="card__actions">
    <a [routerLink]="['/contacts', contact().id, 'edit']" class="btn btn--outline">Edit</a>
    <button class="btn btn--danger" (click)="onDelete()">Delete</button>
  </div>
}

<!-- بعد — حذفنا @if -->
<div class="card__actions">
  <a [routerLink]="['/contacts', contact().id, 'edit']" class="btn btn--outline">Edit</a>
  <button class="btn btn--danger" (click)="onDelete()">Delete</button>
</div>
```

**الجواب:** الأزرار ستظهر لكل المستخدمين. لكن:
- لو مستخدم عادي ضغط "Edit" → الحارس على المسار `/contacts/:id/edit` سيمنعه ويحوّله للقائمة
- لو ضغط "Delete" → عملية الحذف ستنجح! لأنه لا يوجد حماية على مستوى الخدمة (Mock)

> **درس مهم:** الحماية على الواجهة فقط (إخفاء الأزرار) **لا تكفي**. لازم يكون في حماية على مستوى السيرفر أيضاً. في تطبيقنا الحالي، الحماية على السيرفر مسؤولية الـ Backend الحقيقي.

---

## 11 — التصميم والتنسيق (Styling)

### التشبيه: دليل الهوية البصرية

الشركات الكبيرة عندها "دليل هوية بصرية" — مستند يحدد ألوان الشعار، الخطوط المعتمدة، المسافات، إلخ. في مشروعنا، ملفات SCSS تعمل نفس الدور.

### المتغيرات (`_variables.scss`) — ألوان ومقاسات

```scss
// src/styles/_variables.scss

// === لوحة الألوان ===
$primary: #3b82f6;           // أزرق — اللون الرئيسي
$primary-dark: #2563eb;      // أزرق غامق — عند تمرير الماوس (hover)
$success: #22c55e;           // أخضر — النجاح
$danger: #ef4444;            // أحمر — الخطر (حذف، خطأ)
$warning: #f59e0b;           // برتقالي — تحذير

// === المسافات (بناءً على مضاعفات 4px) ===
$space-1: 4px;
$space-2: 8px;
$space-4: 16px;
$space-6: 24px;
$space-8: 32px;

// === الخطوط ===
$font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
$font-size-sm: 0.875rem;    // 14px — نصوص صغيرة
$font-size-base: 1rem;      // 16px — النص العادي
$font-size-2xl: 1.5rem;     // 24px — عناوين

// === زوايا مدوّرة ===
$radius-md: 8px;
$radius-lg: 12px;

// === ظلال ===
$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
$shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);

// === نقاط التجاوب (Breakpoints) ===
$bp-sm: 640px;
$bp-md: 768px;
$bp-lg: 1024px;
```

### القوالب الجاهزة (Mixins) — أنماط قابلة لإعادة الاستخدام

```scss
// src/styles/_mixins.scss

// قالب الزر الأساسي
@mixin button-base {
  display: inline-flex;
  align-items: center;
  padding: v.$space-2 v.$space-4;
  border: none;
  border-radius: v.$radius-md;
  font-size: v.$font-size-sm;
  cursor: pointer;
  transition: background-color v.$transition-fast;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

// زر أساسي (أزرق)
@mixin button-primary {
  @include button-base;
  background-color: v.$primary;
  color: v.$white;
  &:hover:not(:disabled) { background-color: v.$primary-dark; }
}

// زر خطر (أحمر)
@mixin button-danger {
  @include button-base;
  background-color: v.$danger;
  color: v.$white;
  &:hover:not(:disabled) { background-color: v.$danger-dark; }
}

// بطاقة
@mixin card {
  background-color: v.$white;
  border: 1px solid v.$gray-200;
  border-radius: v.$radius-lg;
  box-shadow: v.$shadow-sm;
  padding: v.$space-6;
}

// حقل إدخال
@mixin form-control {
  width: 100%;
  padding: v.$space-2 v.$space-3;
  border: 1px solid v.$gray-300;
  border-radius: v.$radius-md;
  &:focus {
    border-color: v.$primary;
    box-shadow: 0 0 0 3px rgba(v.$primary, 0.1);
  }
  &.ng-invalid.ng-touched {
    border-color: v.$danger;     // حدود حمراء عند الخطأ
  }
}

// تجاوب مع أحجام الشاشات المختلفة
@mixin respond-to($bp) {
  @if $bp == sm { @media (max-width: v.$bp-sm) { @content; } }
  @if $bp == md { @media (max-width: v.$bp-md) { @content; } }
  @if $bp == lg { @media (max-width: v.$bp-lg) { @content; } }
}
```

### ماذا يحدث لو غيّرنا اللون الأساسي؟

```scss
// قبل
$primary: #3b82f6;         // أزرق

// بعد
$primary: #10b981;         // أخضر
```

**الجواب:** **كل** عنصر يستخدم `$primary` سيتحول للأخضر تلقائياً:
- الأزرار الرئيسية
- الروابط
- إطار الحقول عند التركيز
- شعار التطبيق

هذه قوة المتغيرات — تغيير واحد يؤثر على كل المشروع!

---

## 12 — تدفق العمليات الكامل — سيناريوهات عملية

### السيناريو 1: تسجيل الدخول كمدير

```
المستخدم يفتح التطبيق ← http://localhost:4200
         ↓
app.routes.ts: المسار '' يحوّل إلى '/contacts'
         ↓
authGuard: "هل المستخدم مسجّل؟" ← لا!
         ↓
يحوّله إلى '/login?returnUrl=/contacts'
         ↓
Login component يظهر
         ↓
المستخدم يكتب: admin@example.com + password
         ↓
يضغط "Sign In"
         ↓
Login.onSubmit() → authState.login('admin@example.com', 'password')
         ↓
MockAuthApiService.login(): يبحث في MOCK_USERS
         ↓
يجد المستخدم! → يرجع { id: '1', email: 'admin@example.com', role: 'ADMIN', ... }
         ↓
AuthStateService: currentUserSignal.set(user) ← يخزّن المستخدم
         ↓
Login: router.navigateByUrl('/contacts') ← يحوّل لصفحة جهات الاتصال
         ↓
authGuard: "هل المستخدم مسجّل؟" ← نعم! ✅
         ↓
ContactList.ngOnInit() → contactState.loadContacts()
         ↓
loadingSignal.set(true) ← "جاري التحميل..."
         ↓
MockContactApiService.getAll() → يرجع 3 جهات اتصال (بعد 300ms)
         ↓
contactsSignal.set(contacts) ← البيانات تخزّنت
loadingSignal.set(false) ← "انتهى التحميل"
         ↓
الصفحة تعرض 3 بطاقات (مع أزرار Edit و Delete لأنه ADMIN)
```

### السيناريو 2: إضافة جهة اتصال جديدة

```
المدير يضغط "+ Add Contact" في الهيدر
         ↓
Router: يتنقل إلى '/contacts/new'
         ↓
roleGuard(Role.ADMIN): "هل هو مدير؟" ← نعم! ✅
         ↓
ContactAdd component يظهر مع ContactForm فارغ
         ↓
المستخدم يعبّي النموذج:
  firstName: "سارة"
  lastName: "أحمد"
  email: "sara@example.com"
  phone: "0501234567"
         ↓
يضغط "Add Contact"
         ↓
ContactForm.onSubmit():
  - هل النموذج صحيح؟ ← نعم ✅
  - formSubmitted.emit({ firstName: 'سارة', lastName: 'أحمد', ... })
         ↓
ContactAdd.onFormSubmitted(data):
  - contactState.addContact(data)
         ↓
ContactStateService.addContact():
  - api.create(data) → MockContactApiService.create()
         ↓
MockContactApiService.create():
  - يولّد id جديد (مثلاً '4')
  - يضيف createdAt و updatedAt
  - يضيف للمصفوفة الداخلية
  - يرجع الـ Contact الجديد
         ↓
ContactStateService (tap):
  - contactsSignal.update(current => [...current, newContact])
  - القائمة الآن فيها 4 جهات اتصال
         ↓
ContactAdd:
  - formComponent.markAsPristine() ← لا تحذّرني عند المغادرة
  - router.navigate(['/contacts', '4']) ← انتقل لصفحة التفاصيل
         ↓
ContactDetail يظهر بتفاصيل "سارة أحمد"
```

### السيناريو 3: تعديل جهة اتصال

```
المدير في صفحة التفاصيل يضغط "Edit"
         ↓
Router: '/contacts/1/edit'
         ↓
roleGuard: ✅ | unsavedChangesGuard: لا تغييرات
         ↓
ContactEdit.ngOnInit():
  - يقرأ id='1' من URL
  - contactState.getContactById('1')
  - يملأ النموذج ببيانات Alice Johnson
         ↓
المستخدم يغيّر الهاتف من "(555) 123-4567" إلى "(555) 999-8888"
         ↓
النموذج يصبح "dirty" (تعدّل)
         ↓
يضغط "Update Contact"
         ↓
ContactForm.onSubmit() → formSubmitted.emit(data)
         ↓
ContactEdit.onFormSubmitted():
  - contactState.updateContact('1', data)
         ↓
MockContactApiService.update():
  - يجد Alice في المصفوفة
  - يحدّث بياناتها مع updatedAt جديد
  - يرجع النسخة المحدّثة
         ↓
ContactStateService (tap):
  - يستبدل Alice القديمة بالجديدة في contactsSignal
         ↓
router.navigate(['/contacts', '1']) → صفحة التفاصيل المحدّثة
```

**ماذا لو حاول المغادرة بدون حفظ؟**

```
المستخدم يغيّر الهاتف لكن يضغط "رجوع" في المتصفح
         ↓
unsavedChangesGuard: component.hasUnsavedChanges() → true!
         ↓
window.confirm("You have unsaved changes. Are you sure you want to leave?")
         ↓
OK → يغادر ويفقد التغييرات
Cancel → يبقى في صفحة التعديل
```

### السيناريو 4: حذف جهة اتصال

```
المدير في قائمة جهات الاتصال يضغط "Delete" على بطاقة Bob Smith
         ↓
ContactCard: deleteRequested.emit(bobContact)
         ↓
ContactList.onDeleteRequested(bob):
  - contactToDelete.set(bob)
  - showDeleteDialog.set(true)
         ↓
ConfirmDialog يظهر: "Are you sure you want to delete Bob Smith?"
         ↓
[إلغاء] → showDeleteDialog.set(false) — لا شيء يحدث
[حذف] → onDeleteConfirmed()
         ↓
ContactList.onDeleteConfirmed():
  - contactState.deleteContact('2')
         ↓
MockContactApiService.delete('2'):
  - يزيل Bob من المصفوفة
         ↓
ContactStateService (tap):
  - contactsSignal.update(current => current.filter(c => c.id !== '2'))
  - القائمة الآن فيها 2 جهات اتصال فقط
         ↓
showNotification("Bob Smith has been deleted.", 'success')
         ↓
إشعار أخضر يظهر لـ 3 ثوانٍ ثم يختفي
```

### السيناريو 5: تسجيل الدخول كمستخدم عادي — ما الفرق؟

```
المستخدم يسجّل دخول بـ user@example.com + password
         ↓
AuthStateService: role = 'USER'
         ↓
يحوّل لـ '/contacts'
         ↓
ContactList يظهر — نفس البيانات (3 جهات اتصال)
         ↓
لكن بفروقات:
  ❌ لا يوجد زر "+ Add Contact" في الهيدر
  ❌ لا يوجد أزرار "Edit" و "Delete" في البطاقات
  ❌ لو حاول الدخول يدوياً لـ /contacts/new → يُحوَّل لـ /contacts
  ❌ لو حاول الدخول يدوياً لـ /contacts/1/edit → يُحوَّل لـ /contacts
  ✅ يقدر يضغط على اسم جهة الاتصال ليرى التفاصيل
  ✅ لكن بدون أزرار Edit و Delete في صفحة التفاصيل
```

---

## 13 — أخطاء شائعة وكيفية تجنبها

### الخطأ 1: نسيان استيراد المكونات في `imports`

```typescript
// ❌ خطأ — المكون مش مستورد
@Component({
  selector: 'app-contact-list',
  imports: [],    // ← فارغ!
  template: `<app-contact-card />`,  // ← Angular مش عارف شو هذا!
})

// ✅ صح
@Component({
  selector: 'app-contact-list',
  imports: [ContactCard],    // ← الآن Angular يعرف
  template: `<app-contact-card />`,
})
```

**الرسالة:** `'app-contact-card' is not a known element`
**الحل:** أضف المكون في مصفوفة `imports` في الديكوريتور `@Component`.

### الخطأ 2: عدم الاشتراك في Observable

```typescript
// ❌ خطأ — هذا لا يفعل شيء!
this.contactState.deleteContact(id);
// Observable مثل خطة عمل — ما تنفّذ حتى تقول "subscribe"

// ✅ صح
this.contactState.deleteContact(id).subscribe();
```

**التشبيه:** Observable مثل وصفة طبخ. كتابة الوصفة لا تطبخ الأكل. لازم تبدأ تنفّذها (`.subscribe()`).

### الخطأ 3: نسيان `providedIn: 'root'`

```typescript
// ❌ خطأ — الخدمة مش متوفرة
@Injectable()
export class MyService { }

// ✅ صح
@Injectable({ providedIn: 'root' })
export class MyService { }
```

**ملاحظة:** خدمات Mock في مشروعنا لا تستخدم `providedIn: 'root'` لأنها تُسجّل يدوياً في `providers.ts`. لكن خدمات الحالة (State) تستخدمها.

### الخطأ 4: الخلط بين Template-driven و Reactive Forms

```typescript
// ❌ خطأ — خلط بين الطريقتين!
<input [(ngModel)]="name" formControlName="name" />

// ✅ صح — اختار طريقة واحدة
// Reactive (المستخدمة في مشروعنا):
<input formControlName="name" />

// أو Template-driven:
<input [(ngModel)]="name" />
```

**في مشروعنا:** نستخدم **Reactive Forms** فقط — وهي الطريقة الأقوى والأكثر مرونة.

### الخطأ 5: عدم التعامل مع حالة التحميل (Loading)

```html
<!-- ❌ خطأ — لا شيء يظهر أثناء التحميل -->
@for (contact of contacts(); track contact.id) {
  <app-contact-card [contact]="contact" />
}

<!-- ✅ صح — أظهر رسالة تحميل -->
@if (loading()) {
  <div class="loading">Loading contacts...</div>
} @else {
  @for (contact of contacts(); track contact.id) {
    <app-contact-card [contact]="contact" />
  }
}
```

### الخطأ 6: نسيان `track` في `@for`

```html
<!-- ❌ خطأ — Angular لا يعرف كيف يتتبع العناصر -->
@for (contact of contacts()) {
  <app-contact-card [contact]="contact" />
}

<!-- ✅ صح — track يساعد Angular على التحديث الذكي -->
@for (contact of contacts(); track contact.id) {
  <app-contact-card [contact]="contact" />
}
```

**لماذا مهم؟** بدون `track`، Angular يعيد رسم **كل** البطاقات عند أي تغيير. مع `track contact.id`، يعيد رسم البطاقة المتغيرة فقط.

### الخطأ 7: تعديل Signal مباشرة بدلاً من `.set()` أو `.update()`

```typescript
// ❌ خطأ — هذا لا يعمل!
this.contacts().push(newContact);

// ✅ صح — استخدم update
this.contactsSignal.update(current => [...current, newContact]);
```

**لماذا؟** Signals تكتشف التغييرات عند استدعاء `.set()` أو `.update()` فقط. تعديل المصفوفة مباشرة لا يُشغّل أي تحديث.

### الخطأ 8: عدم حماية المسارات بالحراسات

```typescript
// ❌ خطأ — أي شخص يقدر يدخل صفحة الإضافة
{ path: 'new', loadComponent: () => import('./contact-add').then(m => m.ContactAdd) }

// ✅ صح — فقط المدير يقدر يدخل
{
  path: 'new',
  loadComponent: () => import('./contact-add').then(m => m.ContactAdd),
  canActivate: [roleGuard(Role.ADMIN)],
}
```

---

## 14 — ملخص نهائي

### الصورة الكاملة — ربط كل الأجزاء معاً

```
┌─────────────────────────────────────────────────────────┐
│                    المتصفح (Browser)                      │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │                 app.ts (الجذر)                       │ │
│  │  ┌───────────────────────────────────────────────┐  │ │
│  │  │              Header (الشريط العلوي)             │  │ │
│  │  │    شعار | روابط | اسم المستخدم | خروج          │  │ │
│  │  └───────────────────────────────────────────────┘  │ │
│  │                                                     │ │
│  │  ┌───────────────────────────────────────────────┐  │ │
│  │  │          <router-outlet> (المحتوى)             │  │ │
│  │  │                                               │  │ │
│  │  │   ┌─────────────────────────────────────────┐ │  │ │
│  │  │   │  Login | ContactList | ContactDetail     │ │  │ │
│  │  │   │  ContactAdd | ContactEdit                │ │  │ │
│  │  │   │      (حسب المسار الحالي)                  │ │  │ │
│  │  │   └─────────────────────────────────────────┘ │  │ │
│  │  │                                               │  │ │
│  │  └───────────────────────────────────────────────┘  │ │
│  │                                                     │ │
│  │  ┌───────────────────────────────────────────────┐  │ │
│  │  │              Footer (الشريط السفلي)            │  │ │
│  │  └───────────────────────────────────────────────┘  │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### مخطط تدفق البيانات الكامل

```
المستخدم (يضغط زر)
    ↓
Component (المكوّن) ← يحتوي على المنطق والقالب
    ↓
State Service (خدمة الحالة) ← تنسّق بين الواجهة والبيانات
    ↓
API Service (خدمة الـ API) ← ترسل/تستقبل البيانات
    ↓
Mock Service (بيانات وهمية) ← حالياً | Server حقيقي ← مستقبلاً
    ↓
البيانات ترجع للأعلى بنفس المسار
    ↓
Signal يتحدّث ← كل مكون يستخدمه يتحدّث تلقائياً
    ↓
الواجهة تتحدّث ← المستخدم يرى التغيير
```

### مخطط طبقات الحماية

```
المسار (URL)
    ↓
┌─ authGuard: هل مسجّل دخول؟ ──→ [لا] → صفحة Login
│   ↓ [نعم]
├─ roleGuard: هل عنده الصلاحية؟ ──→ [لا] → صفحة القائمة
│   ↓ [نعم]
├─ Component @if: هل نعرض الأزرار؟ ──→ [لا] → إخفاء
│   ↓ [نعم]
└─ Server (مستقبلاً): هل مسموح بالعملية؟ ──→ [لا] → خطأ 403
```

### ملخص المفاهيم الأساسية

| المفهوم | ما هو؟ | مثال من المشروع |
|---|---|---|
| Component | قطعة واجهة مستقلة (HTML + TS + SCSS) | `ContactCard`, `Header`, `Login` |
| Service | منطق أعمال مشترك يعمل في الخلفية | `ContactStateService`, `AuthStateService` |
| Signal | حاوية بيانات تفاعلية — تُحدّث الواجهة تلقائياً | `contactsSignal`, `loadingSignal` |
| Observable | عملية غير متزامنة (مثل طلب من السيرفر) | `api.getAll()`, `api.create()` |
| Guard | حارس يحمي المسارات | `authGuard`, `roleGuard` |
| Route | مسار URL يُظهر مكوّن محدد | `/contacts` → `ContactList` |
| Reactive Form | نموذج إدخال ذكي مع تحقق تلقائي | `ContactForm`, `Login` |
| Interface | تعريف شكل البيانات (عقد) | `Contact`, `User` |
| Enum | قائمة خيارات محددة | `Role.ADMIN`, `Role.USER` |
| Lazy Loading | تحميل الكود عند الحاجة فقط | `loadComponent: () => import(...)` |
| Abstract Class | عقد يحدد ماذا يجب تنفيذه بدون كيف | `ContactApiService` |
| Mock | بيانات وهمية للتطوير | `MockContactApiService` |
| Provider | توصيلة تربط العقد بالتنفيذ | `{ provide: ContactApiService, useClass: MockContactApiService }` |

### خطوات مقترحة للتعلم المستمر

1. **شغّل المشروع** بـ `ng serve` وتصفّحه كمستخدم ومدير
2. **غيّر شيء صغير** — مثل لون زر أو نص — وشوف التأثير
3. **أضف حقل جديد** لموديل `Contact` (مثل `address`) وتتبّع كل الأماكن التي تحتاج تعديل
4. **أنشئ مكوّن بسيط** خاص بك (مثل مكوّن يعرض التاريخ)
5. **ادرس Angular Signals** بعمق — لأنها المستقبل
6. **ادرس RxJS** — على الأقل `subscribe`, `pipe`, `map`, `switchMap`, `tap`
7. **جرّب إنشاء خدمة حقيقية** تتصل بـ REST API بدل Mock

---

> **تذكّر:** البرمجة مثل تعلم لغة جديدة — تحتاج ممارسة يومية. لا تخاف من الأخطاء، كل خطأ هو فرصة تعلّم. المهم تفهم "لماذا" قبل "كيف".
>
> بالتوفيق! 🚀
