# مقارنة الأنظمة | نسخة تجريبية

واجهة عربية لمقارنة الأنظمة المحاسبية وإدارة المشاريع. تشمل الأمثلة ستة أنظمة وثلاث شركات افتراضية وعشرين معيارًا قابلًا للترجيح. أسماء الشركات والموردين والشعار والأسعار والأدلة أمثلة مصممة لهذا العرض. تبدأ سجلات الاجتماعات والعروض فارغة.

## التشغيل محليًا

Use Node.js 22.13 or later and npm. Run these commands from the project root to install dependencies, generate the local Worker configuration, initialize its local D1 database, and start it. Apply the SQL migration once per new local database.

```sh
npm ci
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_curious_toxin.sql
npm start
```

Open the local address printed by Wrangler. The API stores edits in one shared workspace. If you deploy an online instance, restrict access to its workspace before entering business records.

## Source

- `lib/catalog.mjs` holds the fictional catalog, comparison criteria, weights, and assessment logic.
- `app/` contains the right-to-left interface and workspace API.
- `drizzle/` contains the workspace schema migration.

Sample evidence is included in `public/demo-evidence.html`. The fonts and bundled third-party components include their attribution and license notices alongside their files.
