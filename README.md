# MultiZeno Documentation

Static Next.js documentation for MultiZeno. No bot API integration is used.

## Local development

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Brand asset

Copy the supplied brand image to `public/multizeno.webp`. The header logo and browser icon both use this file.

## Official links

- Bot install: https://discord.com/oauth2/authorize?client_id=1183958042153332826&permissions=0&scope=bot%20applications.commands
- Support Discord: https://discord.gg/gAsfq6FF2C
- Dashboard: https://dash.mrvggames.com
- Support email: support@mrvggames.com

## Command reference source

The command directory and individual pages are generated from the 46 command modules in the supplied `src.zip` archive. The extracted metadata is stored in `src/lib/commands.json`. Runtime checks and Discord channel overwrites may add restrictions beyond default registration permissions. Review command source before treating any inferred option or permission as exhaustive.

## Build

```powershell
npm run build
```

Deploy the repository to Vercel and set the production domain to `docs.mrvggames.com`.
