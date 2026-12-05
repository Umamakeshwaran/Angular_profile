# Umamakeshwaran R: personal site (Angular)

Tabs: **Personal** (with a **Self intro** sub-tab), **Family**, **Contact**.
Dark and light themes, mobile bottom tab bar, content taken from your resume.

This folder contains only the application source (`src/`). The Angular project files
(`package.json`, `angular.json`, ...) come from the Angular CLI on your own computer, so they
always match the Angular version you install.

## Run it (Windows PowerShell)

```powershell
cd umamakesh-profile
.\setup.ps1
```

## Run it (Mac / Linux)

```bash
cd umamakesh-profile
bash setup.sh
```

The script creates a new Angular project next to this folder, copies `src/` into it and
starts the dev server at http://localhost:4200. It needs Node.js 20 or newer.

To run it again later: `cd` into the new project folder and run `npm start`.
To build for hosting: `npm run build` (output in `dist/`; any static host works).

## Change the content

| What | File |
| --- | --- |
| Self intro text, numbers, jobs, skills, certifications | `src/app/data/profile.data.ts` |
| Family members | `src/app/data/family.data.ts` |
| Phone, email, tabs | `src/app/data/site.data.ts` |
| Colours, fonts, spacing | top of `src/styles.css` |

To add another sub-tab under Personal: add it to `PERSONAL_SUBTABS` in `site.data.ts`, create the
page component, and add a child route in `src/app/app.routes.ts`.

## Notes

* The Family tab has one card, written from what you told me about your spouse. Edit or remove it in
  `family.data.ts` before publishing the site.
* Routing uses `/#/` addresses so it works on any static host without extra server settings.
* Fonts (Poppins, Open Sans) load from Google Fonts.
