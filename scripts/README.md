# Source inspection workflow

The initial website intentionally does not invent command metadata.

Next implementation step:
1. Inspect `E:\\GIT\\MultizenoBot`.
2. Identify the command loader and command file format.
3. Write `extract-commands.ts` against the real project structure.
4. Generate a version-controlled command inventory under `src/data/`.
5. Write `validate-documentation.ts` to compare generated commands against documented routes.

Do not guess the bot's command architecture before inspecting it.