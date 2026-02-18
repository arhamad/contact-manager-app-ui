# دليل التدريب — الإصدار الثاني (v2)
## Contact Manager Application — Training Guide

> هذا الدليل مكتوب للمبتدئين من الصفر. كل مصطلح تقني يُشرح فوراً بلغة بسيطة مع تشبيه من الحياة اليومية.

---

# الفصل 1: ما هذا المشروع؟ — الصورة الكبيرة

## التشبيه: دفتر الهاتف الذكي

تخيّل أنك تملك **دفتر هاتف ذكي** على الإنترنت. بدل ما تكتب أسماء وأرقام على ورقة ممكن تضيع، عندك تطبيق يحفظ كل جهات الاتصال بشكل آمن ومنظّم.

## ماذا يستطيع المستخدم أن يفعل؟

| العملية | الوصف | مَن يستطيع؟ |
|---------|-------|-------------|
| **عرض** جهات الاتصال | تصفح القائمة وعرض التفاصيل | الجميع (بعد تسجيل الدخول) |
| **إضافة** جهة اتصال | إنشاء سجل جديد بالاسم والإيميل والهاتف | المدير فقط (ADMIN) |
| **تعديل** جهة اتصال | تغيير بيانات سجل موجود | المدير فقط (ADMIN) |
| **حذف** جهة اتصال | إزالة سجل نهائياً | المدير فقط (ADMIN) |
| **تسجيل حساب** | إنشاء حساب جديد | أي زائر |
| **تسجيل الدخول** | الدخول بالإيميل وكلمة السر | أي مستخدم مسجّل |
| **تسجيل الخروج** | الخروج من الحساب | أي مستخدم مسجّل |

## الفرق بين المدير والمستخدم العادي

```
المدير (ADMIN):     يرى + يضيف + يعدّل + يحذف
المستخدم (USER):    يرى فقط
```

> **تشبيه:** تخيّل مكتبة — كل الزوار يقدرون يقرأون الكتب (عرض)، لكن أمين المكتبة فقط يقدر يضيف كتب جديدة أو يشيل كتب قديمة.

## التطبيق يتصل بسيرفر حقيقي

```
┌─────────────────┐         ┌─────────────────┐
│   التطبيق       │ ------> │   السيرفر       │
│   (Frontend)    │ <------ │   (Backend)     │
│   ما يراه       │         │   حيث تُحفظ     │
│   المستخدم      │         │   البيانات      │
└─────────────────┘         └─────────────────┘
```

> **تشبيه المطعم:** التطبيق هو **صالة المطعم** (القوائم، الطاولات، النادل) — ما يراه الزبون. السيرفر هو **المطبخ** — حيث يُحضَّر الطعام الحقيقي. النادل (HTTP) ينقل الطلبات بينهما.

## ماذا لو: حذفنا نظام الصلاحيات؟

لو حذفنا نظام الصلاحيات (الأدوار)، سيصبح **كل مستخدم قادراً على كل شيء** — إضافة، تعديل، حذف. هذا خطير لأن أي شخص يقدر يحذف كل جهات الاتصال بالخطأ! نظام الصلاحيات مثل **الأقفال على الأبواب** — يمنع الأشخاص غير المخوّلين من الدخول.

---

# الفصل 2: الأدوات التي بُني بها المشروع

## Angular — صندوق أدوات البناء

> **تشبيه:** Angular مثل **صندوق أدوات البنّاء** — فيه مطرقة ومنشار ومسامير وكل ما تحتاجه لبناء بيت. بدل ما تصنع كل أداة بنفسك، Angular يوفرلك أدوات جاهزة لبناء تطبيقات الويب.

Angular هو **إطار عمل** (Framework) من Google لبناء تطبيقات الويب. يساعدك تنظم الكود في قطع صغيرة مرتبة (Components).

```typescript
// مثال: مكون بسيط في Angular
@Component({
  selector: 'app-hello',        // الاسم في HTML
  template: '<h1>مرحباً!</h1>', // ما يظهر على الشاشة
})
export class Hello {}
```

## TypeScript — لغة البرمجة بقواعد صارمة

> **تشبيه:** TypeScript مثل **الكتابة الرسمية** — لها قواعد صارمة (كل كلمة لها نوع محدد)، بينما JavaScript العادية مثل الكتابة العادية (بدون قواعد).

TypeScript تضيف **أنواع البيانات** للغة JavaScript. هذا يساعدك تكتشف الأخطاء قبل ما يشتغل الكود.

```typescript
// بدون TypeScript (JavaScript عادي) — لا أحد يعرف نوع البيانات
let name = 'أحمد';
let age = 25;

// مع TypeScript — واضح أن name نص و age رقم
let name: string = 'أحمد';
let age: number = 25;
// لو كتبت: age = 'خمسة' ← خطأ! لأن age لازم يكون رقم
```

## SCSS — مصمم الديكور

> **تشبيه:** SCSS مثل **مصمم ديكور المبنى** — يحدد الألوان والخطوط والمسافات. المبنى (HTML) يحدد الهيكل، والمصمم (SCSS) يحدد الشكل.

SCSS هي نسخة محسّنة من CSS تدعم **المتغيرات** و**القوالب الجاهزة**.

```scss
// متغير — لون واحد نستخدمه في كل مكان
$primary: #3b82f6;

// استخدام المتغير
.button {
  background-color: $primary;  // لو غيّرنا $primary، يتغير كل مكان
}
```

## RxJS — نظام توصيل الطلبات

> **تشبيه:** RxJS مثل **تطبيق توصيل طعام** — تطلب الأكل (تُرسل طلب)، وتنتظر حتى يوصل (تستقبل الرد). ممكن تلغي الطلب قبل ما يوصل.

RxJS يدير **العمليات غير المتزامنة** — يعني العمليات التي تأخذ وقت (مثل طلب بيانات من السيرفر).

```typescript
// نطلب بيانات من السيرفر (مثل طلب توصيل)
this.http.get('/api/contacts').subscribe({
  next: (data) => console.log('وصلت البيانات!', data),   // الطلب وصل
  error: (err) => console.log('فشل الطلب!', err),        // حصلت مشكلة
});
```

المفهوم الأساسي: **Observable** (يُنطق: أوبزيرفابل) = مصدر بيانات ممكن تستمع له.
- `subscribe()` = اشترك واستمع للبيانات
- `next` = لما توصل البيانات
- `error` = لما يحصل خطأ

## HttpClient — ساعي البريد

> **تشبيه:** HttpClient مثل **ساعي البريد** — يحمل رسائلك (الطلبات) إلى السيرفر ويرجع بالرد.

```typescript
// إرسال طلب GET (جيب لي البيانات)
this.http.get('/api/contacts');

// إرسال طلب POST (أرسل بيانات جديدة)
this.http.post('/api/contacts', { firstName: 'أحمد', lastName: 'حمد' });

// إرسال طلب PUT (عدّل بيانات موجودة)
this.http.put('/api/contacts/1', { firstName: 'محمد' });

// إرسال طلب DELETE (احذف بيانات)
this.http.delete('/api/contacts/1');
```

## JWT — سوار المعصم

> **تشبيه:** JWT مثل **سوار المهرجان** — لما تدفع التذكرة (تسجّل دخول)، تحصل على سوار (توكن). كل ما تبي تدخل منطقة، يشوفون السوار ويسمحون لك بدون ما تدفع مرة ثانية. السوار له تاريخ انتهاء!

JWT (JSON Web Token) هو **نص مشفّر** يثبت هويتك. يتكون من 3 أجزاء:

```
eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiIxIiwiZXhwIjoxNzA5MjM0NTY3fQ.abc123
|______________________|_______________________________________________|_______|
       الرأس (Header)            المحتوى (Payload)                    التوقيع
```

## localStorage — الخزانة في النادي

> **تشبيه:** localStorage مثل **خزانة في نادي رياضي** — تحط أغراضك فيها، وحتى لو طلعت ورجعت بكرة، أغراضك لسه موجودة.

localStorage يحفظ بيانات **في متصفح المستخدم** بشكل دائم (حتى بعد إغلاق المتصفح).

```typescript
// حفظ بيانات
localStorage.setItem('auth_token', 'eyJhbGci...');

// قراءة بيانات
const token = localStorage.getItem('auth_token');

// حذف بيانات
localStorage.removeItem('auth_token');
```

---

# الفصل 3: خريطة المشروع — أين يوجد كل شيء؟

## تشبيه: مبنى مكاتب متعدد الطوابق

تخيّل المشروع كأنه **مبنى مكاتب**:
- **الطابق الأرضي** (`src/`) = المدخل الرئيسي
- **طابق الإدارة** (`core/`) = الخدمات الأساسية (أمن، حراسة، بريد)
- **طابق الأقسام** (`features/`) = أقسام العمل الفعلي (قسم الحسابات، قسم جهات الاتصال)
- **المخزن المشترك** (`shared/`) = أدوات يستخدمها الجميع
- **غرفة التحكم** (`state/`) = لوحة المعلومات المركزية

## شجرة الملفات الكاملة

```
src/
├── main.ts                          ← مفتاح تشغيل التطبيق
├── index.html                       ← صفحة HTML الوحيدة
├── styles.scss                      ← نقطة دخول التنسيقات
├── styles/
│   ├── _variables.scss              ← ألوان وأحجام موحّدة
│   ├── _mixins.scss                 ← قوالب تنسيق جاهزة
│   └── _base.scss                   ← إعادة ضبط المتصفح
├── environments/
│   ├── environment.ts               ← إعدادات التطوير (localhost:8080)
│   └── environment.prod.ts          ← إعدادات الإنتاج (localhost:9090)
│
└── app/
    ├── app.ts                       ← المكون الجذري (الغلاف)
    ├── app.html                     ← هيكل الصفحة (Header + Content + Footer)
    ├── app.scss                     ← تنسيق الغلاف
    ├── app.config.ts                ← إعدادات التطبيق (providers)
    ├── app.routes.ts                ← خريطة الطرق الرئيسية
    │
    ├── core/                        ← الخدمات الأساسية (الإدارة)
    │   ├── api/
    │   │   ├── auth-api.service.ts          ← عقد خدمة المصادقة (abstract)
    │   │   ├── contact-api.service.ts       ← عقد خدمة جهات الاتصال (abstract)
    │   │   ├── providers.ts                 ← التبديل بين التنفيذات
    │   │   ├── http/
    │   │   │   ├── http-auth-api.service.ts     ← تنفيذ حقيقي (HTTP)
    │   │   │   └── http-contact-api.service.ts  ← تنفيذ حقيقي (HTTP)
    │   │   └── mock/
    │   │       ├── mock-auth-api.service.ts     ← تنفيذ وهمي (تجريبي)
    │   │       └── mock-contact-api.service.ts  ← تنفيذ وهمي (تجريبي)
    │   ├── auth/
    │   │   └── token.service.ts             ← إدارة التوكن (حفظ/قراءة/مسح)
    │   ├── interceptor/
    │   │   ├── auth.interceptor.ts          ← يضيف التوكن للطلبات تلقائياً
    │   │   └── error.interceptor.ts         ← يترجم الأخطاء لرسائل مفهومة
    │   ├── guards/
    │   │   ├── auth.guard.ts                ← هل أنت مسجّل دخول؟
    │   │   ├── guest.guard.ts               ← أنت مسجّل بالفعل!
    │   │   ├── role.guard.ts                ← هل أنت مدير؟
    │   │   └── unsaved-changes.guard.ts     ← عندك تغييرات غير محفوظة!
    │   └── layout/
    │       ├── header/                      ← الشريط العلوي
    │       └── footer/                      ← الشريط السفلي
    │
    ├── features/                    ← أقسام العمل
    │   ├── auth/                    ← قسم المصادقة
    │   │   ├── auth.routes.ts               ← مسارات تسجيل الدخول والتسجيل
    │   │   ├── models/                      ← نماذج البيانات
    │   │   │   ├── user.model.ts
    │   │   │   ├── role.model.ts
    │   │   │   ├── login-request.model.ts
    │   │   │   ├── register-request.model.ts
    │   │   │   └── auth-response.model.ts
    │   │   └── pages/
    │   │       ├── login/                   ← صفحة تسجيل الدخول
    │   │       └── register/                ← صفحة التسجيل
    │   │
    │   └── contacts/                ← قسم جهات الاتصال
    │       ├── contacts.routes.ts           ← مسارات جهات الاتصال
    │       ├── models/
    │       │   └── contact.model.ts
    │       ├── components/                  ← مكونات مُعاد استخدامها
    │       │   ├── contact-form/            ← نموذج إدخال مشترك
    │       │   └── contact-card/            ← بطاقة عرض في القائمة
    │       └── pages/
    │           ├── contact-list/            ← صفحة القائمة
    │           ├── contact-detail/          ← صفحة التفاصيل
    │           ├── contact-add/             ← صفحة الإضافة
    │           └── contact-edit/            ← صفحة التعديل
    │
    ├── shared/                      ← المكونات المشتركة
    │   └── components/
    │       ├── confirm-dialog/              ← نافذة تأكيد الحذف
    │       └── validation-message/          ← رسائل خطأ الحقول
    │
    └── state/                       ← إدارة الحالة المركزية
        ├── auth-state.service.ts            ← ذاكرة تسجيل الدخول
        └── contact-state.service.ts         ← ذاكرة جهات الاتصال
```

## جدول المجلدات

| المجلد | الوظيفة | التشبيه |
|--------|---------|---------|
| `src/` | المدخل الرئيسي للمشروع | باب المبنى الرئيسي |
| `app/` | كل كود التطبيق | المبنى نفسه |
| `core/` | خدمات أساسية لا تتكرر | قسم الإدارة العامة |
| `core/api/` | التواصل مع السيرفر | قسم البريد |
| `core/auth/` | إدارة التوكن | مكتب الأمن |
| `core/interceptor/` | اعتراض الطلبات والردود | نقاط التفتيش |
| `core/guards/` | حماية الصفحات | حراس الأبواب |
| `core/layout/` | الهيكل العام (رأس + ذيل) | واجهة المبنى |
| `features/` | الميزات الرئيسية | أقسام العمل |
| `features/auth/` | تسجيل دخول وتسجيل حساب | مكتب الاستقبال |
| `features/contacts/` | إدارة جهات الاتصال | قسم السجلات |
| `shared/` | مكونات مشتركة | المخزن المشترك |
| `state/` | إدارة الحالة المركزية | غرفة التحكم |
| `styles/` | ملفات التنسيق العامة | دليل الهوية البصرية |
| `environments/` | إعدادات البيئة | لوحة الإعدادات |

## تمرين: أين تذهب؟

| لو أردت... | اذهب إلى |
|-------------|----------|
| تعديل شكل صفحة تسجيل الدخول | `features/auth/pages/login/login.scss` |
| إضافة حقل جديد لنموذج جهة الاتصال | `features/contacts/models/contact.model.ts` |
| تغيير لون الزر الرئيسي | `styles/_variables.scss` (غيّر `$primary`) |
| تعديل رسالة الخطأ عند فشل الاتصال | `core/interceptor/error.interceptor.ts` |
| إضافة صفحة جديدة | `features/` (أنشئ مجلد جديد) |
| تغيير عنوان السيرفر | `environments/environment.ts` |

---

# الفصل 4: كيف يبدأ التطبيق؟ — من الضغط على Enter حتى ظهور الصفحة

## الخطوة 1: نقطة البداية — `main.ts`

> **تشبيه:** `main.ts` مثل **مفتاح تشغيل السيارة** — بدونه لا شيء يعمل.

```typescript
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

**سطراً بسطر:**

| السطر | الشرح |
|-------|-------|
| `import { bootstrapApplication }` | استورد دالة التشغيل من Angular |
| `import { appConfig }` | استورد إعدادات التطبيق |
| `import { App }` | استورد المكون الجذري (الغلاف الخارجي) |
| `bootstrapApplication(App, appConfig)` | **شغّل التطبيق** بهذا المكون وهذه الإعدادات |
| `.catch((err) => ...)` | لو حصل خطأ، اطبعه في الـ console |

## الخطوة 2: الإعدادات — `app.config.ts`

> **تشبيه:** `app.config.ts` مثل **قائمة المستلزمات** قبل بداية مشروع البناء — تحدد كل الأدوات والمواد المطلوبة.

```typescript
// src/app/app.config.ts
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { apiProviders } from '@core/api/providers';
import { authInterceptor } from '@core/interceptor/auth.interceptor';
import { errorInterceptor } from '@core/interceptor/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([errorInterceptor, authInterceptor])),
    ...apiProviders,
  ]
};
```

**سطراً بسطر:**

| الإعداد | الوظيفة | التشبيه |
|---------|---------|---------|
| `provideBrowserGlobalErrorListeners()` | يستمع للأخطاء العامة في المتصفح | جهاز إنذار الحريق |
| `provideRouter(routes)` | يفعّل نظام التنقل بين الصفحات | تركيب لوحات الإرشاد |
| `provideHttpClient(withInterceptors([...]))` | يفعّل ساعي البريد مع نقاط التفتيش | تعيين ساعي بريد + حراس |
| `...apiProviders` | يحدد أي تنفيذ نستخدم (HTTP أو Mock) | اختيار المطبخ (حقيقي أو تدريبي) |

> **ملاحظة مهمة:** ترتيب المعترضات مهم! `errorInterceptor` يأتي أولاً ثم `authInterceptor`. الطلب يمر بهما بالترتيب ذهاباً، والرد يمر بهما بالعكس.

## الخطوة 3: المكون الجذري — `app.ts` + `app.html`

> **تشبيه:** المكون الجذري مثل **الإطار الخارجي للوحة** — يحتوي كل شيء بداخله.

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
<app-header />          <!-- الشريط العلوي (ثابت دائماً) -->

<main class="main-content">
  <router-outlet />     <!-- هنا يتغير المحتوى حسب الصفحة -->
</main>

<app-footer />          <!-- الشريط السفلي (ثابت دائماً) -->
```

**البنية:**

```
┌──────────────────────────────────────┐
│           <app-header />             │  ← ثابت (تنقل + معلومات المستخدم)
├──────────────────────────────────────┤
│                                      │
│         <router-outlet />            │  ← متغير (يعرض الصفحة الحالية)
│                                      │
│  (هنا يظهر: Login أو ContactList    │
│   أو ContactDetail أو ...)           │
│                                      │
├──────────────────────────────────────┤
│           <app-footer />             │  ← ثابت (حقوق النشر)
└──────────────────────────────────────┘
```

## الخطوة 4: خريطة الطرق — `app.routes.ts`

> **تشبيه:** `app.routes.ts` مثل **فهرس الكتاب** — يقول لك "الفصل 1 في صفحة 5، الفصل 2 في صفحة 20..."

```typescript
// src/app/app.routes.ts
export const routes: Routes = [
  {
    path: 'auth',                    // المسار: /auth
    loadChildren: () =>              // حمّل مسارات المصادقة (كسول)
      import('./features/auth/auth.routes').then((m) => m.authRoutes),
    canActivate: [guestGuard],       // فقط للزوار (غير مسجلين)
  },
  {
    path: 'contacts',                // المسار: /contacts
    loadChildren: () =>              // حمّل مسارات جهات الاتصال (كسول)
      import('./features/contacts/contacts.routes').then((m) => m.contactsRoutes),
    canActivate: [authGuard],        // فقط للمسجلين
  },
  { path: '', redirectTo: 'contacts', pathMatch: 'full' },  // الصفحة الرئيسية → جهات الاتصال
  { path: '**', redirectTo: 'contacts' },                    // أي مسار غير معروف → جهات الاتصال
];
```

## الملخص: مسار التشغيل الكامل

```
1. المتصفح يفتح index.html
   ↓
2. يجد <app-root></app-root>
   ↓
3. main.ts يشتغل → يستدعي bootstrapApplication()
   ↓
4. app.config.ts يحمّل الإعدادات (Router + HttpClient + Interceptors + Providers)
   ↓
5. app.ts (المكون الجذري) يُرسم على الشاشة
   ↓
6. app.html يعرض: Header + router-outlet + Footer
   ↓
7. Router يقرأ المسار من العنوان (URL)
   ↓
8. يحمّل المكون المناسب داخل <router-outlet>
```

## ماذا لو؟

| ماذا لو... | النتيجة |
|-------------|---------|
| حذفنا `provideRouter(routes)` | لن يعمل التنقل — الصفحات لا تتغير أبداً |
| حذفنا `provideHttpClient(...)` | لن يستطيع التطبيق التواصل مع السيرفر — كل الطلبات تفشل |
| حذفنا `...apiProviders` | Angular لن يعرف أي تنفيذ يستخدم للخدمات — خطأ في التشغيل |
| حذفنا `<router-outlet />` من app.html | الصفحات لن تظهر أبداً — فقط Header و Footer |

---

# الفصل 5: نظام التنقل بين الصفحات (Routing)

## ما هو الـ Router؟

> **تشبيه:** Router مثل **لوحة إرشادية في مبنى** — تقول "المحاسبة في الطابق 2، الموارد البشرية في الطابق 3". كل مسار (URL) يوصلك لصفحة مختلفة.

عندما يكتب المستخدم عنوان في المتصفح مثل `/contacts`، الـ Router يقرأ هذا العنوان ويعرض الصفحة المناسبة.

## جدول المسارات الكامل

| المسار | المكون | الحماية | الوصف |
|--------|--------|---------|-------|
| `/` | — | — | يحوّل تلقائياً إلى `/contacts` |
| `/auth/login` | Login | `guestGuard` | صفحة تسجيل الدخول |
| `/auth/register` | Register | `guestGuard` | صفحة إنشاء حساب |
| `/contacts` | ContactList | `authGuard` | قائمة جهات الاتصال |
| `/contacts/new` | ContactAdd | `authGuard` + `roleGuard(ADMIN)` + `unsavedChangesGuard` | إضافة جهة اتصال |
| `/contacts/:id` | ContactDetail | `authGuard` | تفاصيل جهة اتصال |
| `/contacts/:id/edit` | ContactEdit | `authGuard` + `roleGuard(ADMIN)` + `unsavedChangesGuard` | تعديل جهة اتصال |
| `**` | — | — | أي مسار غير معروف → `/contacts` |

> **ملاحظة:** `:id` يعني أن هذا الجزء **متغير** — مثلاً `/contacts/3` يعني "جهة الاتصال رقم 3".

## مسارات المصادقة

```typescript
// src/app/features/auth/auth.routes.ts
export const authRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
];
```

## مسارات جهات الاتصال

```typescript
// src/app/features/contacts/contacts.routes.ts
export const contactsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/contact-list/contact-list').then((m) => m.ContactList),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/contact-add/contact-add').then((m) => m.ContactAdd),
    canActivate: [roleGuard(Role.ADMIN)],       // مدير فقط
    canDeactivate: [unsavedChangesGuard],         // تحذير عند المغادرة بدون حفظ
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/contact-detail/contact-detail').then((m) => m.ContactDetail),
  },
  {
    path: ':id/edit',
    loadComponent: () =>
      import('./pages/contact-edit/contact-edit').then((m) => m.ContactEdit),
    canActivate: [roleGuard(Role.ADMIN)],       // مدير فقط
    canDeactivate: [unsavedChangesGuard],         // تحذير عند المغادرة بدون حفظ
  },
];
```

## التحميل الكسول (Lazy Loading)

> **تشبيه:** Lazy Loading مثل **فتح غرف الفندق عند الحاجة فقط** — بدل ما تفتح كل الغرف من البداية (تستهلك كهرباء)، تفتح فقط الغرفة التي يحتاجها النزيل.

```typescript
// بدون Lazy Loading — يحمّل كل شيء من البداية (بطيء)
{ path: 'login', component: Login }

// مع Lazy Loading — يحمّل فقط عند الحاجة (سريع)
{ path: 'login', loadComponent: () => import('./pages/login/login').then((m) => m.Login) }
```

**الفرق العملي:**
- بدون Lazy Loading: المستخدم ينتظر تحميل **كل** الصفحات قبل ما يشوف أي شيء
- مع Lazy Loading: المستخدم يشوف الصفحة الحالية فوراً، والباقي يتحمل لاحقاً

## ماذا لو؟

| ماذا لو... | النتيجة |
|-------------|---------|
| غيّرنا المسار من `auth` إلى `login` | كل الروابط القديمة (`/auth/login`) تتوقف عن العمل — لازم نغيّر كل مكان يستخدم `/auth` |
| حذفنا `canActivate: [authGuard]` من `contacts` | أي شخص (حتى غير مسجّل) يقدر يشوف جهات الاتصال! |
| حذفنا `path: '**'` | المسارات غير المعروفة تعطي صفحة فارغة بدل التحويل |
| حذفنا `loadComponent` واستخدمنا `component` | يعمل بس يكون أبطأ — يحمّل كل المكونات من البداية |

---

# الفصل 6: شكل البيانات (Models) — الوصفة قبل الطبخ

## ما هو الـ Interface؟

> **تشبيه:** Interface مثل **استمارة فارغة** — تحدد الحقول المطلوبة (اسم، إيميل، هاتف...) لكنها لا تحتوي بيانات فعلية. كل جهة اتصال هي "استمارة معبّأة".

Interface في TypeScript يحدد **شكل البيانات** — ما هي الحقول المطلوبة ونوع كل حقل.

## نموذج الأدوار (Role)

```typescript
// src/app/features/auth/models/role.model.ts
export enum Role {
  ADMIN = 'ADMIN',   // مدير
  USER = 'USER',     // مستخدم عادي
}
```

> **enum** (تعداد) = قائمة محددة من القيم الممكنة. الدور إما `ADMIN` أو `USER` — لا يوجد خيار ثالث.

## نموذج المستخدم (User)

```typescript
// src/app/features/auth/models/user.model.ts
export interface User {
  id: string;           // معرّف فريد (مثل: "1")
  email: string;        // البريد الإلكتروني
  firstName: string;    // الاسم الأول
  lastName: string;     // اسم العائلة
  role: Role;           // الدور (ADMIN أو USER)
}
```

**مثال على بيانات فعلية:**
```typescript
const admin: User = {
  id: '1',
  email: 'admin@example.com',
  firstName: 'Admin',
  lastName: 'User',
  role: Role.ADMIN,
};
```

## نموذج جهة الاتصال (Contact)

```typescript
// src/app/features/contacts/models/contact.model.ts
export interface Contact {
  id: string;           // معرّف فريد
  firstName: string;    // الاسم الأول
  lastName: string;     // اسم العائلة
  email: string;        // البريد الإلكتروني
  phone: string;        // رقم الهاتف
  notes?: string;       // ملاحظات (اختياري — لاحظ علامة ?)
  createdAt: Date;      // تاريخ الإنشاء
  updatedAt: Date;      // تاريخ آخر تعديل
}
```

> **علامة `?`** بعد `notes` تعني أن هذا الحقل **اختياري** — ممكن تضيف جهة اتصال بدون ملاحظات.

## نماذج الطلبات (Requests)

```typescript
// طلب تسجيل الدخول — ما يُرسل للسيرفر
export interface LoginRequest {
  email: string;        // البريد الإلكتروني
  password: string;     // كلمة السر
}

// طلب إنشاء حساب — ما يُرسل للسيرفر
export interface RegisterRequest {
  firstName: string;    // الاسم الأول
  lastName: string;     // اسم العائلة
  email: string;        // البريد الإلكتروني
  password: string;     // كلمة السر
}
```

## نموذج الرد (Response)

```typescript
// الرد من السيرفر بعد تسجيل الدخول أو التسجيل
export interface AuthResponse {
  token: string;        // JWT توكن (سوار المعصم)
  user: User;           // بيانات المستخدم
}
```

> **تدفق البيانات:**
> ```
> المستخدم يكتب الإيميل وكلمة السر
>     ↓
> يُنشأ LoginRequest { email, password }
>     ↓
> يُرسل للسيرفر
>     ↓
> السيرفر يرد بـ AuthResponse { token, user }
>     ↓
> التطبيق يحفظ token في localStorage ويعرض بيانات user
> ```

## ماذا لو؟

| ماذا لو... | النتيجة |
|-------------|---------|
| أضفنا حقل `age: number` لنموذج Contact | لازم نضيفه في النموذج (Form) وفي السيرفر — لحاله ما يسوي شيء |
| حذفنا `token` من AuthResponse | التطبيق ما يقدر يحفظ هوية المستخدم — كل طلب يحتاج تسجيل دخول جديد! |
| حذفنا `?` من `notes` | الملاحظات تصبح إجبارية — كل جهة اتصال لازم يكون فيها ملاحظات |
| غيّرنا `id: string` إلى `id: number` | لازم نغيّر كل مكان يتعامل مع الـ id — TypeScript يعطيك أخطاء حتى تصلح الكل |

---

# الفصل 7: طبقة الخدمات — المحرّك الخفي

## ما هي الخدمة (Service)؟

> **تشبيه:** الخدمة مثل **موظف يعمل خلف الكواليس** — المستخدم لا يراه مباشرة، لكنه يقوم بكل العمل الفعلي (جلب البيانات، إرسال الطلبات، حفظ المعلومات).

في Angular، الخدمة هي كلاس (class) يحتوي **منطق الأعمال** — مثل التواصل مع السيرفر أو إدارة البيانات. المكونات (Components) تستخدم الخدمات بدل ما تتعامل مع التفاصيل مباشرة.

## نمط الخدمة المجردة (Abstract Pattern)

هذا النمط هو أذكى جزء في المشروع. لنفهمه خطوة بخطوة:

### 1. العقد (Abstract Class) — قائمة المهام

> **تشبيه:** العقد مثل **قائمة مهام** — تقول "يجب أن تقدر تسجّل دخول وتسجّل حساب وتسجّل خروج" لكن **لا تحدد كيف**.

```typescript
// src/app/core/api/auth-api.service.ts
export abstract class AuthApiService {
  abstract login(request: LoginRequest): Observable<User>;
  abstract register(request: RegisterRequest): Observable<User>;
  abstract logout(): Observable<void>;
}
```

```typescript
// src/app/core/api/contact-api.service.ts
export abstract class ContactApiService {
  abstract getAll(): Observable<Contact[]>;
  abstract getById(id: string): Observable<Contact>;
  abstract create(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Observable<Contact>;
  abstract update(id: string, data: Partial<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>): Observable<Contact>;
  abstract delete(id: string): Observable<void>;
}
```

> **`Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>`** يعني: "كل حقول Contact **ماعدا** id و createdAt و updatedAt" — لأن السيرفر يولّدها تلقائياً.
>
> **`Partial<...>`** يعني: "كل الحقول **اختيارية**" — لأنك عند التعديل ممكن تغيّر حقل واحد فقط.

### 2. التنفيذ الحقيقي (HTTP) — المطبخ الحقيقي

> **تشبيه:** التنفيذ الحقيقي مثل **المطبخ الحقيقي في مطعم** — يتعامل مع مكونات حقيقية ويرسل طلبات فعلية للسيرفر.

```typescript
// src/app/core/api/http/http-auth-api.service.ts
@Injectable()
export class HttpAuthApiService extends AuthApiService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);
  private readonly baseUrl = `${environment.apiBaseUrl}/auth`;

  login(request: LoginRequest): Observable<User> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, request).pipe(
      map((response) => {
        this.tokenService.save(response.token, response.user); // احفظ التوكن
        return response.user;                                    // ارجع بيانات المستخدم
      })
    );
  }

  register(request: RegisterRequest): Observable<User> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, request).pipe(
      map((response) => {
        this.tokenService.save(response.token, response.user);
        return response.user;
      })
    );
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/logout`, null);
  }
}
```

```typescript
// src/app/core/api/http/http-contact-api.service.ts
function deserializeContact(data: Record<string, unknown>): Contact {
  return {
    ...data,
    createdAt: new Date(data['createdAt'] as string),  // حوّل النص إلى تاريخ
    updatedAt: new Date(data['updatedAt'] as string),
  } as Contact;
}

@Injectable()
export class HttpContactApiService extends ContactApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/contacts`;

  getAll(): Observable<Contact[]> {
    return this.http.get<Record<string, unknown>[]>(this.baseUrl).pipe(
      map((contacts) => contacts.map(deserializeContact))
    );
  }

  getById(id: string): Observable<Contact> {
    return this.http.get<Record<string, unknown>>(`${this.baseUrl}/${id}`).pipe(
      map(deserializeContact)
    );
  }

  create(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Observable<Contact> {
    return this.http.post<Record<string, unknown>>(this.baseUrl, data).pipe(
      map(deserializeContact)
    );
  }

  update(id: string, data: Partial<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>): Observable<Contact> {
    return this.http.put<Record<string, unknown>>(`${this.baseUrl}/${id}`, data).pipe(
      map(deserializeContact)
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
```

> **`deserializeContact`** — السيرفر يرسل التواريخ كنص (مثل `"2025-01-15"`)، هذه الدالة تحوّلها إلى كائن `Date` حقيقي يفهمه JavaScript.

### 3. التنفيذ الوهمي (Mock) — المطبخ التدريبي

> **تشبيه:** التنفيذ الوهمي مثل **مطبخ تدريبي** — يستخدم مكونات بلاستيكية (بيانات وهمية) للتدريب بدون الحاجة لسيرفر حقيقي.

```typescript
// src/app/core/api/mock/mock-auth-api.service.ts
const MOCK_USERS: (User & { password: string })[] = [
  { id: '1', email: 'admin@example.com', password: 'password', role: Role.ADMIN,
    firstName: 'Admin', lastName: 'User' },
  { id: '2', email: 'user@example.com', password: 'password', role: Role.USER,
    firstName: 'Regular', lastName: 'User' },
];

const SIMULATED_DELAY = 300; // تأخير 300ms لمحاكاة الشبكة

@Injectable()
export class MockAuthApiService extends AuthApiService {
  login(request: LoginRequest): Observable<User> {
    const found = MOCK_USERS.find(
      (u) => u.email === request.email && u.password === request.password
    );

    if (!found) {
      return throwError(() => new Error('Invalid email or password.'))
        .pipe(delay(SIMULATED_DELAY));
    }

    const { password: _, ...user } = found;  // أزل كلمة السر من النتيجة
    return of(user).pipe(delay(SIMULATED_DELAY));
  }

  // ... register و logout بنفس الأسلوب
}
```

### 4. التبديل بينهما — `providers.ts`

> **تشبيه:** `providers.ts` مثل **مفتاح التبديل** — تغيّر الطاهي بدون تغيير قائمة الطعام.

```typescript
// src/app/core/api/providers.ts — الإعداد الحالي (HTTP حقيقي)
export const apiProviders: Provider[] = [
  { provide: AuthApiService, useClass: HttpAuthApiService },
  { provide: ContactApiService, useClass: HttpContactApiService },
];
```

**للتبديل إلى Mock (بدون سيرفر):**
```typescript
// فقط غيّر useClass
export const apiProviders: Provider[] = [
  { provide: AuthApiService, useClass: MockAuthApiService },
  { provide: ContactApiService, useClass: MockContactApiService },
];
```

> **الجمال في هذا النمط:** باقي التطبيق **لا يتغير أبداً**. المكونات وخدمات الحالة تتعامل مع `AuthApiService` (العقد) — ولا تعرف ولا تهتم إذا كان التنفيذ HTTP أو Mock.

## إعدادات البيئة (Environment)

> **تشبيه:** إعدادات البيئة مثل **مطبخ التدريب vs المطبخ الحقيقي** — نفس الوصفات لكن عناوين مختلفة.

```typescript
// src/environments/environment.ts (التطوير)
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api',  // سيرفر التطوير
};

// src/environments/environment.prod.ts (الإنتاج)
export const environment = {
  production: true,
  apiBaseUrl: 'http://localhost:9090/api',  // سيرفر الإنتاج
};
```

## خدمة التوكن (TokenService)

> **تشبيه:** TokenService مثل **مدير الأساور في حديقة الألعاب** — يعطيك سوار (token)، يفحص إذا السوار لسه صالح، ويشيله منك لما تطلع.

```typescript
// src/app/core/auth/token.service.ts
@Injectable({ providedIn: 'root' })
export class TokenService {

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);  // جيب التوكن من الخزانة
  }

  getUser(): User | null {
    const json = localStorage.getItem(USER_KEY);  // جيب بيانات المستخدم
    if (!json) return null;
    try {
      return JSON.parse(json) as User;  // حوّل النص إلى كائن User
    } catch {
      this.clear();  // لو البيانات تالفة، امسحها
      return null;
    }
  }

  save(token: string, user: User): void {
    localStorage.setItem(TOKEN_KEY, token);               // احفظ التوكن
    localStorage.setItem(USER_KEY, JSON.stringify(user));  // احفظ المستخدم
  }

  clear(): void {
    localStorage.removeItem(TOKEN_KEY);   // امسح التوكن
    localStorage.removeItem(USER_KEY);    // امسح المستخدم
  }

  isTokenExpired(): boolean {
    const token = this.getToken();
    if (!token) return true;  // لا يوجد توكن = منتهي

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));  // فك تشفير الجزء الثاني
      const expirationMs = payload.exp * 1000;                 // وقت الانتهاء بالمللي ثانية
      return Date.now() >= expirationMs;                       // هل الوقت الحالي تجاوز الانتهاء؟
    } catch {
      return true;  // لو فشل الفك = التوكن تالف = منتهي
    }
  }
}
```

> **كيف يفحص انتهاء الصلاحية:**
> ```
> JWT Token: eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiIxIiwiZXhwIjoxNzA5MjM0NTY3fQ.abc123
>                                  |__________________________________|
>                                  هذا الجزء (Payload) فيه exp = وقت الانتهاء
>
> 1. token.split('.')  → يقسم التوكن عند النقاط → 3 أجزاء
> 2. [1]              → يأخذ الجزء الثاني (Payload)
> 3. atob(...)        → يفك تشفير Base64
> 4. JSON.parse(...)  → يحوّل لكائن JavaScript
> 5. payload.exp      → يقرأ وقت الانتهاء
> 6. Date.now() >= expirationMs → يقارن مع الوقت الحالي
> ```

## أخطاء شائعة

| الخطأ | السبب | الحل |
|-------|-------|------|
| `NullInjectorError: No provider for AuthApiService` | نسيت إضافة `apiProviders` في `app.config.ts` | أضف `...apiProviders` في مصفوفة `providers` |
| التوكن لا يُمسح بعد الخروج | نسيت استدعاء `tokenService.clear()` | تأكد من استدعاء `clear()` في دالة `logout` |
| البيانات تظل بعد الخروج | حفظت البيانات في المكون بدل الخدمة | استخدم State Service (الفصل التالي) |

## ماذا لو؟

| ماذا لو... | النتيجة |
|-------------|---------|
| بدّلنا HTTP بـ Mock في `providers.ts` | التطبيق يعمل بدون سيرفر — مثالي للتطوير والاختبار |
| حذفنا TokenService | لن يُحفظ التوكن → كل مرة تفتح الصفحة لازم تسجّل دخول من جديد |
| حذفنا `delay(300)` من Mock | الاستجابة فورية — لكن لن تشوف مؤشر التحميل (مفيد للاختبار) |

---

# الفصل 8: إدارة الحالة (State Management) — الذاكرة المركزية للتطبيق

## ما هي "الحالة"؟

> **تشبيه:** الحالة مثل **لوحة المعلومات في غرفة العمليات** — كل شخص يرى نفس المعلومات المحدّثة. لما يتغير شيء، الكل يشوف التغيير فوراً.

"الحالة" (State) هي **البيانات الحالية** للتطبيق في أي لحظة — مثلاً: مَن المستخدم المسجّل؟ ما هي جهات الاتصال؟ هل البيانات تتحمّل الآن؟

## لماذا نحتاج إدارة حالة مركزية؟

**المشكلة:** عدة مكونات تحتاج نفس البيانات:
- **Header** يحتاج اسم المستخدم ونوعه (Admin/User)
- **ContactList** يحتاج يعرف هل هو Admin (لعرض زر الإضافة)
- **ContactCard** يحتاج يعرف هل هو Admin (لعرض أزرار التعديل والحذف)

**بدون مركزية:** كل مكون يطلب البيانات بنفسه → طلبات مكررة للسيرفر + بيانات غير متزامنة.

**مع مركزية:** مصدر واحد للحقيقة → طلب واحد + تزامن تلقائي.

> **تشبيه:**
> - **بدون مركزية** = كل موظف يتصل بالمورّد بنفسه ← فوضى ومصاريف زيادة
> - **مع مركزية** = قسم المشتريات يتصل مرة واحدة ويوزع على الجميع ← نظام وتوفير

## ما هي Signals في Angular؟

> **تشبيه:** Signal مثل **مجموعة واتساب** — لما أحد يرسل رسالة (يغيّر القيمة)، **كل الأعضاء** يشوفونها فوراً.

Signal هو **صندوق يحمل قيمة ويُبلّغ الجميع عند تغييرها**.

### العمليات الأساسية:

```typescript
import { signal, computed } from '@angular/core';

// 1. إنشاء signal — صندوق يحمل قيمة
const count = signal(0);              // صندوق فيه الرقم 0

// 2. قراءة القيمة — استدعاء كدالة
console.log(count());                 // يطبع: 0

// 3. تغيير القيمة — set
count.set(5);                         // الآن الصندوق فيه 5
console.log(count());                 // يطبع: 5

// 4. تعديل بناءً على القيمة القديمة — update
count.update(current => current + 1); // أضف 1 على القيمة الحالية
console.log(count());                 // يطبع: 6

// 5. قيمة مشتقة — computed
const doubled = computed(() => count() * 2);  // دائماً = count × 2
console.log(doubled());              // يطبع: 12 (لأن count = 6)

count.set(10);
console.log(doubled());              // يطبع: 20 (تحدّث تلقائياً!)

// 6. نسخة للقراءة فقط — asReadonly
const readonlyCount = count.asReadonly();
// readonlyCount.set(5);  ← خطأ! لا يمكن التعديل
console.log(readonlyCount());        // يمكن القراءة فقط
```

> **`computed()`** مثل **الآلة الحاسبة** — تتغير النتيجة تلقائياً لما تتغير الأرقام.
>
> **`asReadonly()`** مثل **لوحة إعلانات محمية بزجاج** — تشوف لكن ما تعدّل.

## AuthStateService — ذاكرة تسجيل الدخول

```typescript
// src/app/state/auth-state.service.ts
@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly api = inject(AuthApiService);
  private readonly tokenService = inject(TokenService);

  // === الحالة الداخلية (قابلة للتعديل) ===
  private currentUserSignal = signal<User | null>(this.tokenService.getUser());
  //                                              ↑ يبدأ بقراءة المستخدم من localStorage

  // === الحالة العامة (للقراءة فقط) ===
  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === Role.ADMIN);
  readonly displayName = computed(() => {
    const user = this.currentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });

  // === العمليات ===
  login(request: LoginRequest): Observable<User> {
    return this.api.login(request).pipe(
      tap((user) => this.currentUserSignal.set(user))  // حدّث الحالة بعد النجاح
    );
  }

  register(request: RegisterRequest): Observable<User> {
    return this.api.register(request).pipe(
      tap((user) => this.currentUserSignal.set(user))
    );
  }

  logout(): void {
    this.api.logout().subscribe();
    this.clearSession();
  }

  clearSession(): void {
    this.tokenService.clear();           // امسح التوكن من localStorage
    this.currentUserSignal.set(null);    // امسح المستخدم من الذاكرة
  }
}
```

### كيف تتدفق البيانات:

```
┌──────────────┐     login()      ┌───────────────────┐     currentUser     ┌──────────────┐
│  Login       │ ───────────────> │  AuthStateService  │ ─────────────────> │  Header      │
│  Component   │                  │                    │                    │  Component   │
└──────────────┘                  │  currentUserSignal │     isAdmin        ├──────────────┤
                                  │  isLoggedIn        │ ─────────────────> │  ContactList │
                                  │  isAdmin           │                    │  Component   │
                                  │  displayName       │     displayName    ├──────────────┤
                                  └───────────────────┘ ─────────────────> │  ContactCard │
                                                                           │  Component   │
                                                                           └──────────────┘
```

**السلسلة:**
1. المستخدم يسجّل دخول في `Login Component`
2. `Login` يستدعي `authState.login(request)`
3. `AuthStateService` يرسل الطلب للسيرفر عبر `api.login()`
4. لما ينجح، يحدّث `currentUserSignal` بـ `set(user)`
5. كل computed (`isLoggedIn`, `isAdmin`, `displayName`) يتحدث تلقائياً
6. كل مكون يستخدم هذه القيم يتحدث تلقائياً (Header, ContactList, ContactCard)

## ContactStateService — ذاكرة جهات الاتصال

```typescript
// src/app/state/contact-state.service.ts
@Injectable({ providedIn: 'root' })
export class ContactStateService {
  private readonly api = inject(ContactApiService);

  // === الحالة الداخلية ===
  private contactsSignal = signal<Contact[]>([]);           // قائمة جهات الاتصال
  private loadingSignal = signal(false);                     // هل نحمّل؟
  private errorSignal = signal<string | null>(null);         // رسالة الخطأ

  // === الحالة العامة (للقراءة فقط) ===
  readonly contacts = this.contactsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  // === تحميل كل جهات الاتصال ===
  loadContacts(): void {
    this.loadingSignal.set(true);       // ← لافتة "جاري التحميل"
    this.errorSignal.set(null);          // ← امسح أي خطأ سابق

    this.api.getAll().pipe(
      finalize(() => this.loadingSignal.set(false))  // ← أزل لافتة التحميل (نجح أو فشل)
    ).subscribe({
      next: (contacts) => this.contactsSignal.set(contacts),    // نجح → حدّث القائمة
      error: (err) => this.errorSignal.set(err.message),         // فشل → اعرض الخطأ
    });
  }

  // === جلب جهة اتصال واحدة ===
  getContactById(id: string): Observable<Contact | undefined> {
    return this.api.getById(id).pipe(
      catchError(() => of(undefined))    // لو فشل، ارجع undefined
    );
  }

  // === إضافة جهة اتصال ===
  addContact(contactData: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Observable<Contact> {
    return this.api.create(contactData).pipe(
      tap((contact) => {
        // أضف الجديد للقائمة الحالية بدون إعادة تحميل الكل
        this.contactsSignal.update(current => [...current, contact]);
      })
    );
  }

  // === تعديل جهة اتصال ===
  updateContact(
    id: string,
    contactData: Partial<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>
  ): Observable<Contact> {
    return this.api.update(id, contactData).pipe(
      tap((updated) => {
        // استبدل القديم بالجديد في القائمة
        this.contactsSignal.update(current =>
          current.map((c) => (c.id === id ? updated : c))
        );
      })
    );
  }

  // === حذف جهة اتصال ===
  deleteContact(id: string): Observable<void> {
    return this.api.delete(id).pipe(
      tap(() => {
        // أزل المحذوف من القائمة
        this.contactsSignal.update(current =>
          current.filter((c) => c.id !== id)
        );
      })
    );
  }
}
```

### شرح `signal.update()` بمثال عملي:

```typescript
// القائمة الحالية: [Alice, Bob, Carol]

// إضافة: أضف Dave
this.contactsSignal.update(current => [...current, newContact]);
// النتيجة: [Alice, Bob, Carol, Dave]
// شرح: ...current = انسخ كل العناصر الحالية، ثم أضف newContact في النهاية

// تعديل: عدّل Bob
this.contactsSignal.update(current =>
  current.map((c) => (c.id === '2' ? updatedBob : c))
);
// النتيجة: [Alice, updatedBob, Carol]
// شرح: لكل عنصر، لو الـ id يساوي '2' استبدله، وإلا خلّه زي ما هو

// حذف: احذف Carol
this.contactsSignal.update(current =>
  current.filter((c) => c.id !== '3')
);
// النتيجة: [Alice, Bob]
// شرح: خلّ فقط العناصر التي id-ها ليس '3'
```

### كيف تتدفق البيانات:

```
┌──────────┐                    ┌─────────────────────┐                  ┌──────────────┐
│  Server  │  ← API Request ←  │ ContactStateService  │  → contacts →   │ ContactList  │
│          │  → API Response →  │                      │                  │ Component    │
└──────────┘                    │  contactsSignal      │  → loading →    ├──────────────┤
                                │  loadingSignal       │                  │ ContactDetail│
                                │  errorSignal         │  → error →      │ Component    │
                                └─────────────────────┘                  └──────────────┘
```

## مقارنة عملية: بدون State Service vs معها

| | بدون State Service | مع State Service |
|---|---|---|
| **طلبات API** | كل مكون يطلب بنفسه (مكرر) | طلب واحد، يُوزع على الجميع |
| **تزامن البيانات** | مكون يعرض بيانات قديمة ومكون آخر يعرض جديدة | الجميع يرى نفس البيانات |
| **بعد الحذف** | لازم كل مكون يحدّث نفسه | التحديث تلقائي في كل مكان |
| **كود المكون** | طويل ومعقد | قصير — يقرأ من الحالة فقط |

## ماذا لو؟

| ماذا لو... | النتيجة |
|-------------|---------|
| حذفنا `computed` من `isAdmin` وجعلناه عادي | ستحتاج تحديثه **يدوياً** في كل مكان عند تغيّر المستخدم — مصدر لأخطاء كثيرة |
| حذفنا `loadingSignal` | لن يظهر مؤشر "جاري التحميل" — المستخدم يشوف صفحة فارغة |
| لم نحدّث `contactsSignal` بعد الحذف | الاتصال يُحذف من السيرفر لكن **يبقى ظاهراً في الشاشة** حتى يُحدّث الصفحة! |
| استدعينا `api.delete()` مباشرة من المكون | يعمل، لكن القائمة لا تتحدث تلقائياً — لازم تحدّث الصفحة يدوياً |

## أخطاء شائعة

| الخطأ | المشكلة | الحل |
|-------|---------|------|
| استدعاء API مباشرة من المكون | يتجاوز إدارة الحالة → البيانات غير متزامنة | دائماً استخدم State Service |
| نسيان تحديث Signal بعد CRUD | الشاشة لا تتحدث | أضف `tap()` لتحديث الـ signal |
| عدم استخدام `asReadonly()` | المكونات تقدر تعدّل الحالة مباشرة (خطير) | دائماً اعرض نسخة readonly |
| عدم إدارة حالة التحميل والخطأ | تجربة مستخدم سيئة (لا loading, لا error) | أضف `loadingSignal` و `errorSignal` |

---

# الفصل 9: المعترضات (Interceptors) — نقاط التفتيش الأمنية

## ما هو الـ Interceptor؟

> **تشبيه:** Interceptor مثل **نقطة تفتيش أمنية في المطار** — كل مسافر (طلب HTTP) لازم يمر منها ذهاباً وإياباً. يمكن تفحص جواز السفر (تضيف التوكن) أو ترفض السفر (تعالج الأخطاء).

المعترض يعترض **كل** طلب HTTP قبل إرساله للسيرفر، وكل رد قبل وصوله للمكون.

## مسار الطلب والرد

```
المكون                                                              السيرفر
  │                                                                    │
  │  ──── الطلب الأصلي ────>                                          │
  │           │                                                        │
  │     ┌─────▼──────────┐                                             │
  │     │ errorInterceptor│  ← يمر أولاً (لا يفعل شيء ذهاباً)         │
  │     └─────┬──────────┘                                             │
  │     ┌─────▼──────────┐                                             │
  │     │ authInterceptor │  ← يضيف التوكن في الرأس (Header)          │
  │     └─────┬──────────┘                                             │
  │           │                                                        │
  │           └──── الطلب + التوكن ─────────────────────────>          │
  │                                                                    │
  │           <──── الرد من السيرفر ────────────────────────           │
  │           │                                                        │
  │     ┌─────▼──────────┐                                             │
  │     │ authInterceptor │  ← يفحص: هل الرد 401؟                     │
  │     └─────┬──────────┘                                             │
  │     ┌─────▼──────────┐                                             │
  │     │ errorInterceptor│  ← يترجم الأخطاء لرسائل مفهومة           │
  │     └─────┬──────────┘                                             │
  │           │                                                        │
  │  <──── الرد النهائي ─────                                          │
```

## Auth Interceptor — ختم الشركة

> **تشبيه:** authInterceptor مثل **سكرتيرة تختم كل رسالة بختم الشركة** — قبل ما تُرسل أي رسالة، تحط عليها الختم (التوكن) تلقائياً.

```typescript
// src/app/core/interceptor/auth.interceptor.ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenService = inject(TokenService);
  const authState = inject(AuthStateService);
  const router = inject(Router);
  const token = tokenService.getToken();

  // 1. لو يوجد توكن، أضفه في رأس الطلب
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  // 2. أرسل الطلب وانتظر الرد
  return next(authReq).pipe(
    catchError((error) => {
      // 3. لو الرد 401 (غير مصرّح) ومش صفحة دخول/تسجيل
      if (error.status === 401
          && !req.url.includes('/auth/login')
          && !req.url.includes('/auth/register')) {
        authState.clearSession();              // امسح الجلسة
        router.navigateByUrl('/auth/login');    // ارجع لصفحة الدخول
      }
      return throwError(() => error);
    })
  );
};
```

**لماذا `req.clone()`؟**
الطلب (Request) في Angular **غير قابل للتعديل** (immutable). لازم تنسخه (`clone`) وتضيف التعديلات على النسخة.

**لماذا نستثني صفحات الدخول/التسجيل؟**
لأن المستخدم في هذه الصفحات **لم يسجّل دخول بعد** — لا يوجد توكن، وخطأ 401 طبيعي (كلمة سر خاطئة مثلاً). لو ما استثنيناها، بيعيد توجيه المستخدم لصفحة الدخول وهو أصلاً فيها!

## Error Interceptor — المترجم

> **تشبيه:** errorInterceptor مثل **مترجم** — يأخذ رسالة الخطأ التقنية ("HTTP Error 0") ويحولها لرسالة مفهومة ("لا يمكن الاتصال بالسيرفر").

```typescript
// src/app/core/interceptor/error.interceptor.ts
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      // خطأ شبكة (السيرفر مطفأ أو لا يوجد إنترنت)
      if (error.status === 0) {
        return throwError(() =>
          new Error('Unable to connect to the server. Please try again later.')
        );
      }

      // أي خطأ آخر — استخدم رسالة السيرفر أو رسالة افتراضية
      const message = error.error?.message || error.message || 'An unexpected error occurred.';
      return throwError(() => new Error(message));
    })
  );
};
```

| كود الخطأ | المعنى | ما يفعله المعترض |
|-----------|--------|-----------------|
| `0` | لا اتصال بالسيرفر | يعرض "Unable to connect to the server" |
| `401` | غير مصرّح (التوكن منتهي أو خاطئ) | authInterceptor يمسح الجلسة ويحوّل لصفحة الدخول |
| `400`, `404`, `500` | أخطاء أخرى | يعرض رسالة السيرفر أو رسالة افتراضية |

## ماذا لو؟

| ماذا لو... | النتيجة |
|-------------|---------|
| حذفنا `authInterceptor` | التوكن لن يُضاف تلقائياً → كل طلب يُرفض بـ 401 → لا شيء يعمل |
| حذفنا `errorInterceptor` | الأخطاء تظهر بشكل تقني غير مفهوم (مثل `HttpErrorResponse`) |
| عكسنا ترتيبهما في `app.config.ts` | authInterceptor يعمل أولاً ذهاباً و errorInterceptor أولاً إياباً — النتيجة: authInterceptor قد يعالج الخطأ قبل ما يُترجم |

## أخطاء شائعة

| الخطأ | السبب | الحل |
|-------|-------|------|
| التوكن لا يُرسل مع الطلبات | نسيت تسجيل authInterceptor في `app.config.ts` | أضفه في `withInterceptors([...])` |
| `req` لم يتغير بعد إضافة التوكن | عدّلت `req` مباشرة بدل `req.clone()` | دائماً استخدم `clone()` |
| المستخدم يُسجّل خروج فجأة عند الدخول | ما استثنيت مسارات `/auth/login` و `/auth/register` | أضف الشرط `!req.url.includes(...)` |

---

# الفصل 10: حراس الطرق (Guards) — نظام الحماية

## ما هو الـ Guard؟

> **تشبيه:** Guard مثل **حارس أمن على باب كل غرفة** — يسألك أسئلة قبل ما يسمح لك بالدخول: "هل أنت مسجّل؟ هل أنت مدير؟ هل حفظت تغييراتك؟"

Guard هو **دالة** تُنفذ قبل دخول صفحة معينة. تُرجع `true` (ادخل) أو `false`/`UrlTree` (ممنوع، روح لمكان ثاني).

## طبقات الحماية المتتالية

```
المستخدم يحاول الدخول لـ /contacts/new
         │
   ┌─────▼─────────┐
   │  authGuard     │  ← هل أنت مسجّل دخول؟
   │  (مسجّل؟)     │     لا → /auth/login
   └─────┬─────────┘     نعم ↓
   ┌─────▼─────────┐
   │  roleGuard     │  ← هل أنت مدير؟
   │  (ADMIN؟)     │     لا → /contacts
   └─────┬─────────┘     نعم ↓
         │
   ┌─────▼─────────┐
   │  الصفحة       │  ← مرحباً! ادخل
   │  ContactAdd   │
   └───────────────┘
         │
   (عند المغادرة)
   ┌─────▼───────────────┐
   │ unsavedChangesGuard  │  ← هل حفظت تغييراتك؟
   │ (حفظت؟)             │     لا → تأكيد المغادرة
   └─────────────────────┘
```

## Auth Guard — هل أنت مسجّل دخول؟

```typescript
// src/app/core/guards/auth.guard.ts
export const authGuard: CanActivateFn = (route, state) => {
  const authState = inject(AuthStateService);
  const tokenService = inject(TokenService);
  const router = inject(Router);

  // 1. هل يوجد مستخدم والتوكن لسه صالح؟
  if (authState.currentUser() && !tokenService.isTokenExpired()) {
    return true;  // ← ادخل
  }

  // 2. لو التوكن منتهي، امسحه
  if (tokenService.isTokenExpired()) {
    tokenService.clear();
  }

  // 3. حوّل لصفحة الدخول مع حفظ العنوان الأصلي
  return router.createUrlTree(['/auth/login'], {
    queryParams: { returnUrl: state.url },  // ← بعد الدخول، ارجع لهذا العنوان
  });
};
```

> **`returnUrl`** — لو المستخدم حاول يفتح `/contacts/3` بدون تسجيل دخول، يتحوّل لصفحة الدخول. بعد ما يسجّل، يرجع **تلقائياً** لـ `/contacts/3` بدل ما يروح للصفحة الرئيسية.

## Guest Guard — أنت مسجّل بالفعل!

```typescript
// src/app/core/guards/guest.guard.ts
export const guestGuard: CanActivateFn = (route, state) => {
  const authState = inject(AuthStateService);
  const tokenService = inject(TokenService);
  const router = inject(Router);

  // لو مسجّل دخول والتوكن صالح → لا تحتاج صفحة الدخول
  if (authState.currentUser() && !tokenService.isTokenExpired()) {
    return router.createUrlTree(['/contacts']);  // ← روح لجهات الاتصال
  }

  if (tokenService.isTokenExpired()) {
    tokenService.clear();
  }

  return true;  // ← ادخل (مسموح لأنك زائر)
};
```

> **لماذا نحتاجه؟** لأنه غير منطقي أن مستخدم مسجّل دخول يشوف صفحة "سجّل دخول". مثل ما تقول للشخص "ادخل من الباب" وهو أصلاً داخل!

## Role Guard — هل أنت مدير؟

```typescript
// src/app/core/guards/role.guard.ts
export function roleGuard(requiredRole: Role): CanActivateFn {
  return () => {
    const authState = inject(AuthStateService);
    const router = inject(Router);

    // هل دور المستخدم يطابق الدور المطلوب؟
    if (authState.currentUser()?.role === requiredRole) {
      return true;  // ← ادخل
    }

    return router.createUrlTree(['/contacts']);  // ← ممنوع، ارجع للقائمة
  };
}
```

**طريقة الاستخدام في المسارات:**
```typescript
{
  path: 'new',
  loadComponent: () => import('./pages/contact-add/contact-add').then((m) => m.ContactAdd),
  canActivate: [roleGuard(Role.ADMIN)],  // ← فقط المدير يدخل
}
```

> **لاحظ:** `roleGuard` هي **دالة تُنتج guard** (Factory Function) — تمررها الدور المطلوب وترجع لك guard مخصص.

## Unsaved Changes Guard — عندك تغييرات غير محفوظة!

```typescript
// src/app/core/guards/unsaved-changes.guard.ts

// العقد: أي مكون يستخدم هذا الحارس لازم يملك هذه الدالة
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

> **ملاحظة:** هذا الحارس يعمل عند **المغادرة** (CanDeactivate) وليس عند الدخول (CanActivate). يسأل المستخدم "هل أنت متأكد؟" لو عنده تغييرات غير محفوظة.

**كيف يستخدمه المكون:**
```typescript
// في ContactAdd
export class ContactAdd implements HasUnsavedChanges {
  @ViewChild(ContactForm) formComponent!: ContactForm;

  hasUnsavedChanges(): boolean {
    return this.formComponent?.isDirty ?? false;
    // isDirty = هل المستخدم كتب شيء في النموذج ولم يحفظ؟
  }
}
```

## ماذا لو؟

| ماذا لو... | النتيجة |
|-------------|---------|
| حذفنا `authGuard` من مسار `/contacts` | أي شخص (حتى غير مسجّل) يقدر يشوف جهات الاتصال! |
| حذفنا `roleGuard(Role.ADMIN)` من `/contacts/new` | أي مستخدم عادي يقدر يضيف جهات اتصال (وهذا المفروض للمدير فقط) |
| حذفنا `unsavedChangesGuard` | المستخدم يقدر يغادر الصفحة بالخطأ ويفقد كل ما كتبه |
| حذفنا `guestGuard` | المستخدم المسجّل يشوف صفحة الدخول — تجربة مربكة |

---

# الفصل 11: المكونات (Components) — قطع الليغو

## ما هو المكون؟

> **تشبيه:** المكون مثل **قطعة ليغو** — لها شكل ووظيفة محددة، وتقدر تجمع عدة قطع لتبني شيء أكبر. كل قطعة مستقلة ويمكن إعادة استخدامها.

كل مكون في Angular يتكون من **3 ملفات**:
- `.ts` — المنطق (الكود)
- `.html` — القالب (ما يظهر على الشاشة)
- `.scss` — التنسيق (الشكل والألوان)

## مكونات الإطار (Layout)

### Header — الشريط العلوي

```typescript
// src/app/core/layout/header/header.ts
export class Header {
  private authState = inject(AuthStateService);
  private router = inject(Router);

  readonly currentUser = this.authState.currentUser;   // مَن المستخدم؟
  readonly isLoggedIn = this.authState.isLoggedIn;     // هل مسجّل دخول؟
  readonly isAdmin = this.authState.isAdmin;           // هل مدير؟
  readonly displayName = this.authState.displayName;   // الاسم الكامل

  logout(): void {
    this.authState.logout();
    this.router.navigate(['/auth/login']);
  }
}
```

```html
<!-- src/app/core/layout/header/header.html -->
<header class="header">
  <a routerLink="/" class="header__logo">Contact Manager</a>

  @if (isLoggedIn()) {
    <!-- مسجّل دخول: عرض التنقل + معلومات المستخدم -->
    <nav>
      <a routerLink="/contacts">Contacts</a>
      @if (isAdmin()) {
        <a routerLink="/contacts/new">+ Add Contact</a>  <!-- فقط للمدير -->
      }
    </nav>
    <div>
      <span>{{ displayName() }}</span>                    <!-- اسم المستخدم -->
      <span>{{ currentUser()?.role }}</span>               <!-- الدور -->
      <button (click)="logout()">Logout</button>          <!-- زر الخروج -->
    </div>
  } @else {
    <!-- غير مسجّل: عرض روابط الدخول والتسجيل -->
    <nav>
      <a routerLink="/auth/login">Login</a>
      <a routerLink="/auth/register">Register</a>
    </nav>
  }
</header>
```

> **`@if (isLoggedIn())`** — هذا Angular Control Flow الجديد. يعرض المحتوى **فقط** إذا تحقق الشرط.

### Footer — الشريط السفلي

```typescript
// src/app/core/layout/footer/footer.ts
export class Footer {
  currentYear = new Date().getFullYear();  // السنة الحالية (مثل 2026)
}
```

```html
<!-- src/app/core/layout/footer/footer.html -->
<footer class="footer">
  <p>&copy; {{ currentYear }} Contact Manager. Keep coding, keep learning — by Ahmad Hamad.</p>
</footer>
```

## مكونات تسجيل الدخول (Auth)

### Login — صفحة الدخول

| الخاصية | النوع | الوصف |
|---------|-------|-------|
| `loginForm` | FormGroup | نموذج الدخول (email + password) |
| `errorMessage` | Signal&lt;string&gt; | رسالة الخطأ (لو فشل الدخول) |
| `loading` | Signal&lt;boolean&gt; | مؤشر التحميل |
| `showDemoHint` | boolean | هل نعرض بيانات الدخول التجريبية؟ |

```typescript
// الكود المختصر لعملية تسجيل الدخول
onSubmit(): void {
  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();  // أظهر رسائل الخطأ لكل الحقول
    return;
  }

  this.loading.set(true);
  this.authState.login(this.loginForm.value).subscribe({
    next: () => {
      const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/contacts';
      this.router.navigateByUrl(returnUrl);  // بعد النجاح: روح للصفحة المطلوبة
    },
    error: (err) => {
      this.loading.set(false);
      this.errorMessage.set(err.message);   // بعد الفشل: اعرض الخطأ
    },
  });
}
```

### Register — صفحة التسجيل

| الخاصية | النوع | الوصف |
|---------|-------|-------|
| `registerForm` | FormGroup | نموذج التسجيل (5 حقول) |
| `errorMessage` | Signal&lt;string&gt; | رسالة الخطأ |
| `loading` | Signal&lt;boolean&gt; | مؤشر التحميل |

**الميزة الخاصة:** `passwordMatchValidator` — يتحقق أن كلمة السر وتأكيدها متطابقتان.

## مكونات جهات الاتصال

### ContactList — عرض القائمة

| الخاصية | النوع | الوصف |
|---------|-------|-------|
| `contacts` | Signal&lt;Contact[]&gt; | قائمة جهات الاتصال (من ContactStateService) |
| `loading` | Signal&lt;boolean&gt; | مؤشر التحميل |
| `error` | Signal&lt;string&gt; | رسالة الخطأ |
| `showDeleteDialog` | Signal&lt;boolean&gt; | هل نعرض نافذة تأكيد الحذف؟ |
| `contactToDelete` | Signal&lt;Contact&gt; | جهة الاتصال المراد حذفها |
| `notification` | Signal | إشعار النجاح أو الخطأ |
| `isAdmin` | Signal&lt;boolean&gt; | هل المستخدم مدير؟ |

```html
<!-- الهيكل المبسّط لـ contact-list.html -->

<!-- 1. إشعار (نجاح/خطأ) -->
@if (notification(); as notif) {
  <div class="notification">{{ notif.message }}</div>
}

<!-- 2. العنوان + زر الإضافة (للمدير فقط) -->
<div class="list-header">
  <h1>Contacts</h1>
  @if (isAdmin()) {
    <a routerLink="/contacts/new">+ Add Contact</a>
  }
</div>

<!-- 3. حالات العرض المختلفة -->
@if (loading()) {
  <div>Loading contacts...</div>                    <!-- حالة التحميل -->
} @else if (error(); as errorMsg) {
  <div>{{ errorMsg }}</div>                          <!-- حالة الخطأ -->
} @else {
  @if (contacts().length === 0) {
    <div>No contacts yet</div>                       <!-- حالة القائمة الفارغة -->
  } @else {
    <div class="contact-grid">
      @for (contact of contacts(); track contact.id) {
        <app-contact-card [contact]="contact" />     <!-- عرض البطاقات -->
      }
    </div>
  }
}
```

> **`@for (contact of contacts(); track contact.id)`** — حلقة تكرار تعرض بطاقة لكل جهة اتصال. `track contact.id` يساعد Angular يتتبع العناصر لتحسين الأداء.

### ContactDetail — عرض التفاصيل

يعرض كل معلومات جهة الاتصال (الاسم، الإيميل، الهاتف، الملاحظات، تاريخ الإنشاء والتعديل). يوفر أزرار **تعديل** و**حذف** للمدير فقط.

### ContactAdd — إضافة جهة اتصال

| الميزة | التفاصيل |
|--------|---------|
| يستخدم | `ContactForm` (مكون مشترك) |
| يطبّق | `HasUnsavedChanges` (حماية التغييرات) |
| بعد النجاح | ينتقل لصفحة تفاصيل جهة الاتصال الجديدة |
| عند الخطأ | يعرض إشعار خطأ |

```typescript
// src/app/features/contacts/pages/contact-add/contact-add.ts
export class ContactAdd implements HasUnsavedChanges {
  @ViewChild(ContactForm) formComponent!: ContactForm;

  hasUnsavedChanges(): boolean {
    return this.formComponent?.isDirty ?? false;  // هل كتب شيء ولم يحفظ؟
  }

  onFormSubmitted(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): void {
    this.contactState.addContact(data).subscribe({
      next: (contact) => {
        this.formComponent.markAsPristine();          // أبطل حماية التغييرات
        this.router.navigate(['/contacts', contact.id]); // انتقل للتفاصيل
      },
      error: (err) => {
        this.notification.set({ message: err.message, type: 'error' });
      },
    });
  }
}
```

### ContactEdit — تعديل جهة اتصال

مشابه لـ ContactAdd لكنه:
1. يحمّل بيانات جهة الاتصال الحالية عند فتح الصفحة
2. يمرر البيانات الحالية لـ `ContactForm` كـ `initialData`
3. يستخدم `updateContact` بدل `addContact`

### ContactForm — النموذج المشترك (مُعاد استخدامه)

> هذا المكون الذكي — يُستخدم في **الإضافة** و**التعديل** معاً!

| Input/Output | النوع | الوصف |
|-------------|-------|-------|
| `@input initialData` | Contact \| null | بيانات أولية (للتعديل) — null للإضافة |
| `@input loading` | boolean | هل نحفظ الآن؟ |
| `@output formSubmitted` | Event | يُطلق عند الضغط على حفظ |

```typescript
// src/app/features/contacts/components/contact-form/contact-form.ts
export class ContactForm implements OnInit {
  readonly initialData = input<Contact | null>(null);
  readonly loading = input(false);
  readonly formSubmitted = output<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>();

  contactForm!: FormGroup;

  get isDirty(): boolean {
    return this.contactForm?.dirty ?? false;
  }

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName:  ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email:     ['', [Validators.required, Validators.email]],
      phone:     ['', [Validators.maxLength(20)]],
      notes:     ['', [Validators.maxLength(500)]],
    });

    // لو فيه بيانات أولية (تعديل)، عبّئ النموذج
    const data = this.initialData();
    if (data) {
      this.contactForm.patchValue({ ...data, notes: data.notes ?? '' });
      this.contactForm.markAsPristine();  // لا تعتبرها تغييرات
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.formSubmitted.emit(this.contactForm.getRawValue());
  }

  markAsPristine(): void {
    this.contactForm.markAsPristine();  // يُستدعى بعد الحفظ الناجح
  }
}
```

### ContactCard — بطاقة العرض

```typescript
// src/app/features/contacts/components/contact-card/contact-card.ts
export class ContactCard {
  readonly contact = input.required<Contact>();      // جهة الاتصال (مطلوب)
  readonly deleteRequested = output<Contact>();      // حدث طلب الحذف
  readonly isAdmin = inject(AuthStateService).isAdmin;

  onDelete(): void {
    this.deleteRequested.emit(this.contact());       // أبلغ المكون الأب
  }
}
```

> **`input.required<Contact>()`** — يعني هذا الإدخال **إجباري**. لازم تمرر `[contact]="..."` عند استخدام المكون.
>
> **`output<Contact>()`** — يُرسل حدث للمكون الأب. المكون الابن يقول "أنا أبي أحذف هذا" والمكون الأب يقرر ماذا يفعل.

## المكونات المشتركة

### ConfirmDialog — نافذة تأكيد الحذف

```typescript
export class ConfirmDialog {
  readonly title = input<string>('Confirm');            // العنوان
  readonly message = input<string>('Are you sure?');    // الرسالة
  readonly confirmLabel = input<string>('Confirm');     // نص زر التأكيد
  readonly cancelLabel = input<string>('Cancel');       // نص زر الإلغاء

  readonly confirmed = output<void>();    // حدث التأكيد
  readonly cancelled = output<void>();    // حدث الإلغاء
}
```

```html
<div class="dialog-backdrop" (click)="onCancel()">        <!-- خلفية مظلمة -->
  <div class="dialog-panel" (click)="$event.stopPropagation()"> <!-- النافذة -->
    <h3>{{ title() }}</h3>
    <p>{{ message() }}</p>
    <div class="dialog-actions">
      <button (click)="onCancel()">{{ cancelLabel() }}</button>
      <button (click)="onConfirm()">{{ confirmLabel() }}</button>
    </div>
  </div>
</div>
```

> **`$event.stopPropagation()`** — يمنع النقر على النافذة من إغلاقها. بدونها، الضغط على أي مكان (حتى داخل النافذة) يُعتبر ضغط على الخلفية ويُغلق النافذة.

### ValidationMessage — رسائل خطأ الحقول

```typescript
export class ValidationMessage {
  readonly control = input.required<AbstractControl>();  // الحقل المراد فحصه
  readonly label = input<string>('Field');               // اسم الحقل

  get errorMessage(): string | null {
    const ctrl = this.control();
    if (!ctrl || !ctrl.errors || !ctrl.touched) return null;

    if (ctrl.errors['required'])         return `${this.label()} is required.`;
    if (ctrl.errors['email'])            return `Please enter a valid email address.`;
    if (ctrl.errors['minlength'])        return `${this.label()} must be at least ${ctrl.errors['minlength'].requiredLength} characters.`;
    if (ctrl.errors['maxlength'])        return `${this.label()} must be no more than ${ctrl.errors['maxlength'].requiredLength} characters.`;
    if (ctrl.errors['passwordMismatch']) return 'Passwords do not match.';

    return null;
  }
}
```

> **`ctrl.touched`** — يعني أن المستخدم **لمس** الحقل (نقر عليه ثم غادره). لا نعرض رسائل الخطأ حتى يلمس الحقل — لأنه مزعج نعرض أخطاء قبل ما يبدأ الكتابة.

---

# الفصل 12: النماذج والتحقق (Forms & Validation)

## ما هو الـ Reactive Form؟

> **تشبيه:** Reactive Form مثل **استمارة ذكية تفحص نفسها** — كل ما تكتب حرف، الاستمارة تفحص: هل الحقل فارغ؟ هل الإيميل صحيح؟ هل كلمة السر طويلة كفاية؟

في Angular يوجد نوعان من النماذج:
- **Template-driven** — بسيط لكن محدود
- **Reactive** — أقوى وأكثر تحكماً (هذا ما نستخدمه)

## المفاهيم الأساسية

```typescript
// FormControl = حقل واحد
const email = new FormControl('', [Validators.required, Validators.email]);

// FormGroup = مجموعة حقول
const loginForm = new FormGroup({
  email: new FormControl(''),
  password: new FormControl(''),
});

// أو باستخدام FormBuilder (أسهل)
const loginForm = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  //      ↑ القيمة الأولية    ↑ قواعد التحقق
  password: ['', [Validators.required, Validators.minLength(6)]],
});
```

## قواعد التحقق لكل نموذج

### نموذج تسجيل الدخول (Login)

| الحقل | القواعد | رسالة الخطأ |
|-------|---------|------------|
| email | `required`, `email` | "Email is required." / "Please enter a valid email address." |
| password | `required`, `minLength(6)` | "Password is required." / "Password must be at least 6 characters." |

### نموذج التسجيل (Register)

| الحقل | القواعد | رسالة الخطأ |
|-------|---------|------------|
| firstName | `required` | "First name is required." |
| lastName | `required` | "Last name is required." |
| email | `required`, `email` | "Email is required." / "Please enter a valid email address." |
| password | `required`, `minLength(6)` | "Password is required." / "Password must be at least 6 characters." |
| confirmPassword | `required`, `passwordMismatch` | "Confirm password is required." / "Passwords do not match." |

### نموذج جهة الاتصال (Contact)

| الحقل | القواعد | رسالة الخطأ |
|-------|---------|------------|
| firstName | `required`, `minLength(2)`, `maxLength(50)` | "First name is required." / "...at least 2..." / "...no more than 50..." |
| lastName | `required`, `minLength(2)`, `maxLength(50)` | (مثل firstName) |
| email | `required`, `email` | "Email is required." / "Please enter a valid email address." |
| phone | `maxLength(20)` | "Phone must be no more than 20 characters." |
| notes | `maxLength(500)` | "Notes must be no more than 500 characters." |

## التحقق المخصص: passwordMatchValidator

```typescript
// في Register Component
private passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmPasswordCtrl = group.get('confirmPassword')!;
  const isMatch = password === confirmPasswordCtrl.value;

  const errors = { ...confirmPasswordCtrl.errors };

  if (isMatch) {
    delete errors['passwordMismatch'];        // أزل الخطأ لو متطابقتان
  } else {
    errors['passwordMismatch'] = true;         // أضف الخطأ لو مختلفتان
  }

  confirmPasswordCtrl.setErrors(Object.keys(errors).length ? errors : null);
  return isMatch ? null : { passwordMismatch: true };
}
```

> **تشبيه:** هذا المحقق مثل **فحص المكونات معاً** — لا يكفي أن كل حقل صحيح بمفرده، لازم نفحص العلاقة بينهما (هل كلمة السر = تأكيد كلمة السر؟).

**الفرق عن التحقق العادي:**
- التحقق العادي (Validators.required) → يفحص **حقل واحد**
- التحقق المخصص (passwordMatchValidator) → يفحص **حقلين معاً**

## كيف تظهر رسائل الخطأ

```html
<!-- في أي نموذج -->
<input formControlName="email" />
<app-validation-message [control]="form.controls['email']" label="Email" />
```

**الشروط لظهور الرسالة:**
1. الحقل **فيه خطأ** (`control.invalid`)
2. المستخدم **لمس الحقل** (`control.touched`)

## ماذا لو؟

| ماذا لو... | النتيجة |
|-------------|---------|
| غيّرنا `minLength` من 6 إلى 12 | كلمات السر الأقل من 12 حرف تُرفض — قد يزعج المستخدمين |
| حذفنا `required` من email | المستخدم يقدر يسجّل بدون إيميل — مشكلة كبيرة! |
| حذفنا `markAllAsTouched()` | لو المستخدم ضغط "حفظ" بدون ما يلمس أي حقل، رسائل الخطأ ما تظهر |
| حذفنا `ReactiveFormsModule` من imports | خطأ: Angular لا يعرف `formGroup` و `formControlName` |

## أخطاء شائعة

| الخطأ | السبب | الحل |
|-------|-------|------|
| `Can't bind to 'formGroup'` | نسيت import `ReactiveFormsModule` | أضفها في `imports` الخاص بالمكون |
| رسائل الخطأ لا تظهر | نسيت `markAllAsTouched()` عند submit | أضفها في بداية `onSubmit()` |
| النموذج لا يُرسل | النموذج `invalid` وما فيه رسائل واضحة | تحقق من قواعد التحقق وأضف `ValidationMessage` لكل حقل |
| التغييرات لا تُكتشف بعد الحفظ | نسيت `markAsPristine()` | استدعيها بعد الحفظ الناجح |

---

# الفصل 13: التصميم والتنسيق (Styling)

## ما هو SCSS؟

> **تشبيه:** SCSS مثل **دليل الهوية البصرية لشركة** — يحدد الألوان الرسمية، الخطوط، المسافات، وكل شيء يخص الشكل. بدلاً من تكرار نفس القيم في كل مكان، تحددها مرة واحدة.

SCSS هي نسخة محسّنة من CSS تدعم: المتغيرات، القوالب الجاهزة (Mixins)، التداخل (Nesting)، والحسابات.

## المتغيرات — `_variables.scss`

```scss
// src/styles/_variables.scss

// === الألوان ===
$primary: #3b82f6;          // الأزرق الرئيسي
$primary-dark: #2563eb;     // أزرق غامق (عند التمرير)
$success: #22c55e;          // أخضر (نجاح)
$danger: #ef4444;           // أحمر (خطأ/حذف)
$white: #ffffff;
$gray-50: #f8fafc;          // رمادي فاتح جداً (خلفية)
$gray-900: #0f172a;         // رمادي غامق جداً (نص)

// === المسافات (مبنية على 8px) ===
$space-1: 4px;    $space-2: 8px;    $space-3: 12px;
$space-4: 16px;   $space-5: 20px;   $space-6: 24px;
$space-8: 32px;   $space-16: 64px;

// === أحجام الخط ===
$font-size-xs: 0.75rem;    // 12px — صغير جداً
$font-size-sm: 0.875rem;   // 14px — صغير
$font-size-base: 1rem;     // 16px — عادي
$font-size-lg: 1.125rem;   // 18px — كبير
$font-size-2xl: 1.5rem;    // 24px — عناوين

// === التخطيط ===
$header-height: 64px;          // ارتفاع الشريط العلوي
$footer-height: 48px;          // ارتفاع الشريط السفلي
$container-max-width: 1200px;  // أقصى عرض للمحتوى

// === الحواف والظلال ===
$radius-md: 8px;               // حواف دائرية متوسطة
$radius-lg: 12px;              // حواف دائرية كبيرة
$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);   // ظل خفيف
$shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1); // ظل متوسط

// === الانتقالات ===
$transition-fast: 150ms ease;  // انتقال سريع (hover)
```

## القوالب الجاهزة — `_mixins.scss`

> **تشبيه:** Mixin مثل **ختم جاهز** — بدل ما تكتب نفس الكود كل مرة، تختمه مرة وحدة.

```scss
// src/styles/_mixins.scss

// === Flexbox مساعدات ===
@mixin flex-center {                    // توسيط أفقي وعمودي
  display: flex;
  align-items: center;
  justify-content: center;
}

@mixin flex-between {                   // محتوى مع مسافة بينهما
  display: flex;
  align-items: center;
  justify-content: space-between;
}

@mixin flex-column {                    // ترتيب عمودي
  display: flex;
  flex-direction: column;
}

// === أزرار ===
@mixin button-base {                    // أساس كل زر
  display: inline-flex;
  align-items: center;
  padding: $space-2 $space-4;
  border: none;
  border-radius: $radius-md;
  font-size: $font-size-sm;
  cursor: pointer;
  transition: background-color $transition-fast;

  &:disabled { opacity: 0.5; cursor: not-allowed; }
}

@mixin button-primary { @include button-base; background-color: $primary; color: $white; }
@mixin button-danger  { @include button-base; background-color: $danger;  color: $white; }
@mixin button-outline { @include button-base; background-color: transparent; border: 1px solid $gray-300; }

// === بطاقة ===
@mixin card {
  background-color: $white;
  border: 1px solid $gray-200;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  padding: $space-6;
}

// === حقل إدخال ===
@mixin form-control {
  display: block;
  width: 100%;
  padding: $space-2 $space-3;
  border: 1px solid $gray-300;
  border-radius: $radius-md;

  &:focus {
    outline: none;
    border-color: $primary;
    box-shadow: 0 0 0 3px rgba($primary, 0.1);
  }

  &.ng-invalid.ng-touched {    // حقل فيه خطأ + لمسه المستخدم
    border-color: $danger;       // حدود حمراء
  }
}
```

## الأساسات — `_base.scss`

```scss
// src/styles/_base.scss — إعادة ضبط المتصفح

*, *::before, *::after {
  box-sizing: border-box;   // الحجم يشمل الحشو والحدود
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', sans-serif;
  background-color: $gray-50;
  color: $gray-900;
}

a {
  color: $primary;
  text-decoration: none;     // بدون خط تحت
}

button {
  cursor: pointer;
  border: none;
  background: none;
}
```

## التنسيق المحلي لكل مكون

كل مكون له ملف `.scss` خاص — التنسيقات فيه **لا تتسرب** لمكونات أخرى (بفضل View Encapsulation).

```scss
// مثال: contact-card.scss — يستخدم المتغيرات والقوالب
@use 'styles/variables' as v;   // استورد المتغيرات
@use 'styles/mixins' as m;     // استورد القوالب

.card {
  @include m.card;              // ← استخدم قالب البطاقة
  @include m.flex-column;       // ← ترتيب عمودي

  &__name {
    font-size: v.$font-size-lg;  // ← استخدم حجم خط من المتغيرات
    color: v.$gray-900;
  }
}
```

## ماذا لو؟

| ماذا لو... | النتيجة |
|-------------|---------|
| غيّرنا `$primary` من أزرق `#3b82f6` لأحمر `#ef4444` | **كل** الأزرار والروابط والعناصر الأساسية تتغير للأحمر — تغيير واحد يؤثر على كل مكان! |
| حذفنا `_base.scss` | كل متصفح يعرض الصفحة بشكل مختلف — margins وpaddings غير متوقعة |
| حذفنا `@use 'styles/variables'` من مكون | خطأ: المتغيرات غير معروفة في هذا الملف |

---

# الفصل 14: سيناريوهات عملية — تتبّع العمليات خطوة بخطوة

## السيناريو 1: تسجيل حساب جديد

```
1. المستخدم يفتح /auth/register
   │
2. guestGuard يفحص: مسجّل دخول؟
   │  لا → يسمح بالدخول ✓
   │
3. Register Component يظهر مع نموذج التسجيل
   │
4. المستخدم يعبّئ: firstName, lastName, email, password, confirmPassword
   │
5. يضغط "Sign Up"
   │
6. onSubmit() → يفحص النموذج:
   │  غير صالح → markAllAsTouched() → تظهر رسائل الخطأ
   │  صالح ↓
   │
7. authState.register(request)
   │  ↓
8. AuthApiService.register() → يرسل POST /api/auth/register
   │  ↓
9. السيرفر يرد بـ AuthResponse { token, user }
   │  ↓
10. HttpAuthApiService يحفظ token و user في localStorage
    │  ↓
11. AuthStateService يحدّث currentUserSignal
    │  ↓
12. Header يتحدث تلقائياً (يعرض اسم المستخدم + Logout)
    │  ↓
13. router.navigateByUrl('/contacts') → ينتقل لقائمة جهات الاتصال
```

## السيناريو 2: تسجيل الدخول

```
1. المستخدم يفتح /auth/login
   │
2. guestGuard يفحص: مسجّل دخول؟
   │  لا → يسمح ✓
   │
3. Login Component يظهر
   │
4. المستخدم يكتب email + password → يضغط "Sign In"
   │
5. authState.login(request)
   │  ↓
6. POST /api/auth/login → السيرفر يرد بـ { token, user }
   │  ↓
7. token يُحفظ في localStorage
   │  ↓
8. currentUserSignal يتحدث → isLoggedIn = true
   │  ↓
9. لو كان فيه returnUrl → يروح له
   │  ما فيه → يروح /contacts
   │  ↓
10. authGuard يسمح (مسجّل + توكن صالح) ✓
    │  ↓
11. ContactList.ngOnInit() → contactState.loadContacts()
    │  ↓
12. GET /api/contacts → السيرفر يرد بقائمة جهات الاتصال
    │  ↓
13. contactsSignal يتحدث → البطاقات تظهر على الشاشة
```

## السيناريو 3: إضافة جهة اتصال (مدير)

```
1. المدير يضغط "+ Add Contact"
   │
2. router → /contacts/new
   │
3. authGuard: مسجّل دخول؟ ✓
   │
4. roleGuard(ADMIN): مدير؟ ✓
   │
5. ContactAdd يظهر مع ContactForm (فارغ)
   │
6. المدير يعبّئ النموذج → يضغط "Add Contact"
   │
7. ContactForm.onSubmit() → formSubmitted.emit(data)
   │
8. ContactAdd.onFormSubmitted(data)
   │  ↓
9. contactState.addContact(data)
   │  ↓
10. POST /api/contacts → السيرفر يُنشئ جهة الاتصال ويرد بها
    │  ↓
11. contactsSignal.update([...current, newContact])
    │  ↓
12. formComponent.markAsPristine() → إبطال حماية التغييرات
    │  ↓
13. router.navigate(['/contacts', contact.id]) → صفحة التفاصيل
```

## السيناريو 4: تعديل جهة اتصال

```
1. المدير يضغط "Edit" في صفحة التفاصيل أو البطاقة
   │
2. router → /contacts/:id/edit
   │
3. authGuard ✓ → roleGuard(ADMIN) ✓
   │
4. ContactEdit.ngOnInit()
   │  ↓
5. contactState.getContactById(id) → يجلب البيانات الحالية
   │  ↓
6. ContactForm يظهر مع البيانات الحالية (initialData)
   │
7. المدير يعدّل البيانات → يضغط "Update Contact"
   │
8. contactState.updateContact(id, data)
   │  ↓
9. PUT /api/contacts/:id → السيرفر يحدّث ويرد بالجديد
   │  ↓
10. contactsSignal.update(current.map(...)) → يستبدل القديم بالجديد
    │  ↓
11. router.navigate(['/contacts', id]) → صفحة التفاصيل المحدّثة
```

## السيناريو 5: حذف جهة اتصال (مع نافذة التأكيد)

```
1. المدير يضغط "Delete" في القائمة أو التفاصيل
   │
2. showDeleteDialog.set(true) → ConfirmDialog يظهر
   │
3. "Are you sure you want to delete Alice Johnson?"
   │
   ├── المدير يضغط "Cancel" → showDeleteDialog.set(false) → النافذة تختفي
   │
   └── المدير يضغط "Delete" → onDeleteConfirmed()
       │
4. contactState.deleteContact(id)
   │  ↓
5. DELETE /api/contacts/:id → السيرفر يحذف
   │  ↓
6. contactsSignal.update(current.filter(...)) → يُزيل من القائمة
   │  ↓
7. إشعار "Alice Johnson has been deleted." يظهر لمدة 3 ثوانٍ
```

## السيناريو 6: مستخدم عادي يحاول الإضافة (ممنوع!)

```
1. مستخدم عادي (USER) يكتب /contacts/new في العنوان
   │
2. authGuard: مسجّل دخول؟ ✓
   │
3. roleGuard(ADMIN): مدير؟ ✗ (دوره USER)
   │
4. router.createUrlTree(['/contacts']) → يتحوّل لقائمة جهات الاتصال
   │
5. المستخدم لا يرى صفحة الإضافة أبداً
   │
ملاحظة: في Header و ContactList و ContactCard، أزرار الإضافة والتعديل
والحذف لا تظهر أصلاً لأن @if (isAdmin()) يُخفيها.
```

## السيناريو 7: انتهاء صلاحية التوكن أثناء التصفح

```
1. المستخدم يتصفح التطبيق بشكل طبيعي
   │
2. التوكن ينتهي (مر وقت طويل)
   │
3. المستخدم يحاول أي عملية (مثل فتح جهة اتصال)
   │
4. GET /api/contacts/:id → السيرفر يرد بـ 401 Unauthorized
   │
5. authInterceptor يلتقط الخطأ:
   │  ↓ error.status === 401 && ليس صفحة دخول
   │
6. authState.clearSession()
   │  ↓ tokenService.clear() → يمسح من localStorage
   │  ↓ currentUserSignal.set(null) → isLoggedIn = false
   │
7. router.navigateByUrl('/auth/login') → يتحوّل لصفحة الدخول
   │
8. Header يتحدث تلقائياً → يعرض Login + Register بدل اسم المستخدم
```

## السيناريو 8: السيرفر مُطفأ — خطأ في الشبكة

```
1. المستخدم يحاول تسجيل الدخول
   │
2. POST /api/auth/login → فشل (لا اتصال)
   │
3. errorInterceptor يلتقط الخطأ:
   │  ↓ error.status === 0 (خطأ شبكة)
   │
4. يُحوّل الخطأ إلى:
   │  "Unable to connect to the server. Please try again later."
   │
5. Login Component يعرض الرسالة في الـ error div
   │
   ┌──────────────────────────────────────────────┐
   │  ⚠ Unable to connect to the server.          │
   │    Please try again later.                    │
   └──────────────────────────────────────────────┘
```

---

# الفصل 15: أخطاء شائعة يقع فيها المبتدئون

## 1. نسيان import الوحدات في المكون

**الخطأ:**
```
Error: Can't bind to 'formGroup' since it isn't a known property of 'form'.
```

**السبب:** نسيت إضافة `ReactiveFormsModule` في `imports` الخاص بالمكون.

**الحل:**
```typescript
@Component({
  imports: [ReactiveFormsModule],  // ← أضف هذا
})
```

---

## 2. نسيان تسجيل الـ Providers

**الخطأ:**
```
NullInjectorError: No provider for AuthApiService!
```

**السبب:** Angular لا يعرف أي تنفيذ يستخدم لـ `AuthApiService`.

**الحل:** تأكد من وجود `...apiProviders` في `app.config.ts`:
```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    ...apiProviders,  // ← هذا ضروري
  ]
};
```

---

## 3. مسار خاطئ في الـ Router

**الخطأ:** الصفحة لا تظهر — يتحوّل لصفحة أخرى أو صفحة فارغة.

**السبب:** المسار لا يطابق ما هو مُعرّف في الـ routes.

**الحل:** تحقق من:
- هل المسار مكتوب بشكل صحيح؟ (`contacts` وليس `contact`)
- هل `routerLink` يبدأ بـ `/`؟ (`/contacts/new` وليس `contacts/new`)
- هل فيه مسار `**` يلتقط كل شيء قبل المسار المطلوب؟

---

## 4. نسيان Guards على المسارات

**الخطأ:** أي مستخدم يقدر يدخل أي صفحة!

**السبب:** نسيت إضافة `canActivate` في تعريف المسار.

**الحل:**
```typescript
{
  path: 'new',
  loadComponent: () => ...,
  canActivate: [roleGuard(Role.ADMIN)],  // ← لا تنسى هذا
}
```

---

## 5. تعديل الطلب (Request) مباشرة في المعترض

**الخطأ:**
```
TypeError: Cannot set properties of a read-only object
```

**السبب:** الطلب HTTP في Angular غير قابل للتعديل (immutable).

**الحل:** استخدم `clone()`:
```typescript
// خطأ
req.headers.set('Authorization', `Bearer ${token}`);

// صح
const authReq = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
```

---

## 6. استدعاء API مباشرة من المكون

**الخطأ:** البيانات غير متزامنة بين المكونات.

**السبب:** المكون يتعامل مع API مباشرة بدل المرور عبر State Service.

**الحل:** دائماً استخدم State Service:
```typescript
// خطأ
this.api.delete(id).subscribe();

// صح
this.contactState.deleteContact(id).subscribe();
```

---

## 7. نسيان تحديث Signal بعد عملية CRUD

**الخطأ:** الشاشة لا تتحدث بعد الإضافة/التعديل/الحذف.

**السبب:** العملية نجحت على السيرفر لكن الـ signal ما تحدّث.

**الحل:** أضف `tap()` لتحديث الـ signal:
```typescript
deleteContact(id: string): Observable<void> {
  return this.api.delete(id).pipe(
    tap(() => {
      this.contactsSignal.update(current => current.filter((c) => c.id !== id));
    })
  );
}
```

---

## 8. عدم مسح التوكن عند الخروج

**الخطأ:** بعد تسجيل الخروج، المستخدم لا زال يقدر يدخل الصفحات المحمية.

**السبب:** التوكن لا زال محفوظ في localStorage.

**الحل:** استدعي `tokenService.clear()` + `currentUserSignal.set(null)`:
```typescript
clearSession(): void {
  this.tokenService.clear();
  this.currentUserSignal.set(null);
}
```

---

## 9. عدم استخدام `markAllAsTouched()`

**الخطأ:** المستخدم يضغط "حفظ" والنموذج لا يحفظ ولا يعرض أخطاء.

**السبب:** الحقول لم تُلمس (touched) فرسائل الخطأ لا تظهر.

**الحل:**
```typescript
onSubmit(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();  // ← أظهر كل الأخطاء
    return;
  }
  // ...
}
```

---

## 10. عدم استخدام `asReadonly()` للـ Signals

**الخطأ:** مكون يعدّل الحالة مباشرة بدل المرور عبر الخدمة.

**السبب:** عرضت الـ signal الأصلي بدل نسخة readonly.

**الحل:**
```typescript
// خطأ — المكون يقدر يعدّل مباشرة
readonly contacts = this.contactsSignal;

// صح — المكون يقدر يقرأ فقط
readonly contacts = this.contactsSignal.asReadonly();
```

---

## 11. نسيان `track` في حلقة `@for`

**الخطأ:**
```
Error: @for loop requires a "track" expression
```

**السبب:** Angular يحتاج خاصية فريدة لتتبع العناصر.

**الحل:**
```html
@for (contact of contacts(); track contact.id) {
  <app-contact-card [contact]="contact" />
}
```

---

## 12. عدم التعامل مع حالة التحميل والخطأ

**الخطأ:** المستخدم يشوف صفحة فارغة أثناء تحميل البيانات.

**السبب:** لا يوجد مؤشر تحميل أو رسالة خطأ.

**الحل:**
```html
@if (loading()) {
  <div>Loading...</div>
} @else if (error(); as errorMsg) {
  <div>{{ errorMsg }}</div>
} @else {
  <!-- المحتوى -->
}
```

---

# الفصل 16: الملخص النهائي — ربط كل القطع معاً

## رسم المعمارية الكامل

```
                            ┌─────────────────────────────────────────────────┐
                            │                   المستخدم                      │
                            │            (المتصفح / Browser)                  │
                            └────────────────────┬────────────────────────────┘
                                                 │
                            ┌────────────────────▼────────────────────────────┐
                            │              index.html + main.ts               │
                            │           (نقطة البداية — مفتاح التشغيل)        │
                            └────────────────────┬────────────────────────────┘
                                                 │
                            ┌────────────────────▼────────────────────────────┐
                            │              app.config.ts                       │
                            │     (Router + HttpClient + Interceptors)         │
                            └────────────────────┬────────────────────────────┘
                                                 │
                            ┌────────────────────▼────────────────────────────┐
                            │              App Component                       │
                            │         ┌──────────────────────┐                │
                            │         │      Header          │                │
                            │         ├──────────────────────┤                │
                            │         │   <router-outlet>    │                │
                            │         ├──────────────────────┤                │
                            │         │      Footer          │                │
                            │         └──────────────────────┘                │
                            └────────────────────┬────────────────────────────┘
                                                 │
                     ┌───────────────────────────┼──────────────────────────────┐
                     │                           │                              │
           ┌─────────▼─────────┐    ┌────────────▼────────────┐   ┌────────────▼──────┐
           │   Auth Pages       │    │   Contact Pages          │   │   Guards          │
           │  Login / Register  │    │  List/Detail/Add/Edit    │   │  auth / guest    │
           └─────────┬─────────┘    └────────────┬────────────┘   │  role / unsaved  │
                     │                           │                 └───────────────────┘
                     │                           │
           ┌─────────▼───────────────────────────▼────────────────┐
           │              State Services                           │
           │     AuthStateService    ContactStateService            │
           │     (Signals + Logic)   (Signals + Logic)             │
           └─────────┬───────────────────────────┬────────────────┘
                     │                           │
           ┌─────────▼───────────────────────────▼────────────────┐
           │              API Services (Abstract)                  │
           │     AuthApiService       ContactApiService             │
           └─────────┬───────────────────────────┬────────────────┘
                     │                           │
           ┌─────────▼──────────┐    ┌───────────▼───────────────┐
           │   HTTP Implementation│    │   Mock Implementation     │
           │  (يتصل بالسيرفر)    │    │  (بيانات وهمية)           │
           └─────────┬──────────┘    └──────────────────────────┘
                     │
           ┌─────────▼───────────────────────────────────────────┐
           │              Interceptors                            │
           │     errorInterceptor → authInterceptor               │
           └─────────┬───────────────────────────────────────────┘
                     │
           ┌─────────▼───────────────────────────────────────────┐
           │              TokenService                            │
           │     getToken / save / clear / isTokenExpired         │
           │     (localStorage)                                   │
           └─────────┬───────────────────────────────────────────┘
                     │
           ┌─────────▼───────────────────────────────────────────┐
           │                   السيرفر (Backend)                  │
           │              http://localhost:8080/api                │
           └─────────────────────────────────────────────────────┘
```

## طبقات الحماية الكاملة

```
طلب المستخدم: "أريد الدخول لـ /contacts/new"

الطبقة 1: Router
  └── هل المسار موجود؟ ✓

الطبقة 2: authGuard
  └── هل مسجّل دخول + التوكن صالح؟
      ├── لا → /auth/login (مع returnUrl)
      └── نعم ↓

الطبقة 3: roleGuard(ADMIN)
  └── هل دوره ADMIN؟
      ├── لا → /contacts
      └── نعم ↓

الطبقة 4: المكون يظهر ✓

الطبقة 5: authInterceptor (عند أي طلب HTTP)
  └── يضيف التوكن تلقائياً
  └── لو الرد 401 → clearSession → /auth/login

الطبقة 6: unsavedChangesGuard (عند المغادرة)
  └── هل فيه تغييرات غير محفوظة؟
      ├── نعم → "هل أنت متأكد؟"
      └── لا → يسمح بالمغادرة
```

## جدول المفاهيم الرئيسية

| المفهوم | الشرح | التشبيه | الملف |
|---------|-------|---------|-------|
| Component | قطعة واجهة لها شكل ووظيفة | قطعة ليغو | `*.ts` + `*.html` + `*.scss` |
| Service | كلاس يحتوي منطق الأعمال | موظف خلف الكواليس | `*.service.ts` |
| Signal | صندوق يحمل قيمة ويُبلّغ عند التغيير | مجموعة واتساب | `signal()`, `computed()` |
| Route | مسار URL يوصل لصفحة محددة | لوحة إرشادية | `*.routes.ts` |
| Guard | حارس يحمي الصفحات | حارس أمن | `*.guard.ts` |
| Interceptor | يعترض طلبات HTTP | نقطة تفتيش | `*.interceptor.ts` |
| Interface | يحدد شكل البيانات | استمارة فارغة | `*.model.ts` |
| Reactive Form | نموذج إدخال ذكي | استمارة تفحص نفسها | `FormGroup`, `FormControl` |
| Observable | مصدر بيانات غير متزامن | طلب توصيل طعام | `Observable<T>` |
| JWT | توكن يثبت هوية المستخدم | سوار المهرجان | `TokenService` |
| localStorage | تخزين دائم في المتصفح | خزانة في النادي | `localStorage.setItem()` |
| Lazy Loading | تحميل الصفحات عند الحاجة | فتح الغرف عند الطلب | `loadComponent()` |
| Abstract Class | عقد بدون تنفيذ | قائمة مهام | `abstract class` |
| Provider | يربط العقد بالتنفيذ | مفتاح تبديل | `providers.ts` |
| SCSS Variable | قيمة مُعاد استخدامها | لون رسمي في الهوية | `$primary`, `$space-4` |
| Mixin | قالب تنسيق جاهز | ختم جاهز | `@mixin`, `@include` |

## خطوات التعلم المقترحة

اقرأ الكود بهذا الترتيب:

```
1. Models (الفصل 6)
   ← افهم شكل البيانات أولاً
   📂 features/auth/models/ + features/contacts/models/

2. Services (الفصل 7)
   ← افهم كيف نجلب ونُرسل البيانات
   📂 core/api/ + core/auth/

3. State (الفصل 8)
   ← افهم كيف نُدير البيانات مركزياً
   📂 state/

4. Guards + Interceptors (الفصل 9-10)
   ← افهم نظام الحماية
   📂 core/guards/ + core/interceptor/

5. Routes (الفصل 5)
   ← افهم التنقل بين الصفحات
   📂 app.routes.ts + auth.routes.ts + contacts.routes.ts

6. Components (الفصل 11)
   ← افهم الواجهة وتفاعل المستخدم
   📂 features/ + shared/ + core/layout/

7. Forms (الفصل 12)
   ← افهم النماذج والتحقق
   📂 (داخل المكونات)

8. Styles (الفصل 13)
   ← افهم التصميم
   📂 styles/ + *.scss
```

## خاتمة

هذا التطبيق — رغم بساطته — يستخدم **أنماط حقيقية** تُستخدم في المشاريع الكبيرة:

- **فصل المسؤوليات:** كل ملف له وظيفة واحدة واضحة
- **إدارة حالة مركزية:** مصدر واحد للحقيقة (Signals)
- **نمط Abstract/Concrete:** يسهّل الاختبار والتبديل
- **حماية متعددة الطبقات:** Guards + Interceptors + Role-based UI
- **مكونات قابلة لإعادة الاستخدام:** ContactForm, ContactCard, ConfirmDialog, ValidationMessage
- **تحميل كسول:** لأداء أفضل

**تذكّر:** أفضل طريقة للتعلم هي **قراءة الكود وتعديله**. جرّب تغيّر أشياء وشوف ماذا يحصل — هذا أسرع طريق للفهم!

