# Nimba Trade Group website

Corporate B2B site built with Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| To change | Edit |
| --- | --- |
| Company name, tagline, email, domain, social links | `src/config/site.ts` |
| Black or light colour theme | `theme` in `src/config/site.ts` |
| White footer | `data-theme="light"` in `src/components/site-footer.tsx`; remove it and the footer follows the site theme |
| Opening on the first visit | `src/components/intro.tsx`, timing in `src/app/globals.css` |
| Official logo | Files in `public/`, set by `logo` in `src/config/site.ts`; supplied original in `src/assets/brand/`. Tab icons: `favicon.ico`, `icon.png`, `apple-icon.png` in `src/app/` |
| Products, and verified origins, grades and specifications | `src/content/products.ts` |
| Form fields and wording | `src/content/inquiries.ts` |
| Photos and their credits | `src/content/images.ts` |
| Colours and type sizes | `src/app/globals.css` |

### Publishing verified product facts

`verified` in `src/content/products.ts` starts empty, so product pages say that details are confirmed per lot.
Add an origin, grade (such as W320) or specification only when documents for an actual lot confirm it.
It then appears on the product page.

## Inquiry email

Forms are sent through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and fill it in, and set the
same variables in Vercel. Until then, the forms tell visitors that the message was not sent and offer to open the
same details in their email app. They never report a false success.

Forms have a hidden spam trap but no rate limit. If spam appears, add a Vercel Firewall rate-limit rule.

## Going live

1. Finish trademark clearance, or update `src/config/site.ts` with the new name.
2. Have the Privacy Policy and Terms of Use reviewed by a lawyer.
3. Import the repository in Vercel and add the environment variables.
4. Connect the domain and send a test inquiry from each form.
5. Set `SITE_INDEXING=true` and redeploy. Until then every page carries a `noindex` tag.
6. Submit `/sitemap.xml` in Google Search Console.

## Photos

The main cashew and cocoa images were supplied by the company. All other photos are from Wikimedia Commons. Most licences require the credits on `/image-credits`, so keep that page while the
photos are in use. Replace them with the company's own photography when it is available.
