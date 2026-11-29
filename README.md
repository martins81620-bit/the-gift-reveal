# The Gift Reveal

An interactive, personalised prize announcement demonstration. The cash prize, truck, package, sender and proposed delivery date are unverified. The site collects no information and contains no payment or claim flow.

## Stack

Next.js App Router, React, strict TypeScript, Tailwind CSS, Framer Motion, Canvas Confetti, Lucide React, npm, Git, GitHub and Vercel. There is no database or authentication.

## Local development

Use Node.js 22 LTS or a compatible newer LTS version.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Review the read-only demonstration details and activate **Submit Information** to open the gift and move to the showcase. System reduced-motion settings disable confetti and animated scrolling.

## Directory structure

- `src/app/` holds the route, layout, metadata, favicon and global stylesheet.
- `src/components/` holds the welcome, reveal, prize, truck, package, delivery, sender and footer components.
- `src/config/announcement.ts` holds the announcement details and references the vehicle photo.
- `public/images/truck.jpeg` holds the original supplied photograph.
- `next.config.ts` sets the no-index response header. The page also supplies robots metadata.

## Update the announcement

Edit `src/config/announcement.ts` to update the recipient, sender, amount, currency, package label, proposed date or disclosure. Replace `public/images/truck.jpeg` with the original JPEG for the announcement and update the vehicle name and alt text as needed. Next.js derives the intrinsic dimensions from the static import and serves responsive image variants.

## Validate

```sh
npm run lint
npx tsc --noEmit
npm run build
npm start
```

At desktop and mobile widths, check that the demo disclosure is visible, keyboard activation moves focus to the showcase, the confetti fires once, the original truck photo loads, and the browser console reports no errors. Repeat with reduced motion enabled and on the approved Vercel deployment.

## GitHub and Vercel

After the repository owner approves the source and supplies the GitHub repository URL, configure the `origin` remote if none exists. Review `git status` and the staged files, then commit and push to `main` or the existing production branch. Keep authentication credentials in GitHub's sign-in or credential tooling.

In Vercel, import the approved GitHub repository, choose the Next.js preset, select the repository root, and set the production branch to match GitHub. Deploy after approval and run the validation steps on the resulting URL, including checking the `X-Robots-Tag` header. Vercel needs no application secrets for this project.

## Known limitations

The reveal resets on reload. The announcement does not verify identities, prizes or delivery details. No delivery year or package contents were provided.
