# 🚀 Complete NPM Publish Guide — react-theme-forge

Follow these steps exactly to go from zero to a published npm package.

---

## STEP 1: Prerequisites

Make sure you have these installed:

```bash
node --version    # Need v18+ recommended
npm --version     # Need v8+
git --version     # Need git
```

---

## STEP 2: Set Up the Project

```bash
# Create and enter the project folder
mkdir react-theme-forge
cd react-theme-forge

# Copy all source files into this folder (provided separately)
# Then install all dependencies:
npm install
```

---

## STEP 3: Build the Package

```bash
npm run build
```

This runs Rollup and produces the `dist/` folder with:
- `dist/index.js`       — CommonJS build (for older bundlers / Node)
- `dist/index.esm.js`   — ES Module build (for Vite, webpack, etc.)
- `dist/index.d.ts`     — TypeScript declarations

---

## STEP 4: Run Tests

```bash
npm test
```

All tests in `__tests__/ThemeProvider.test.tsx` should pass.

---

## STEP 5: Create an npm Account

1. Go to https://www.npmjs.com/signup
2. Create a free account
3. Verify your email address

---

## STEP 6: Login to npm in Your Terminal

```bash
npm login
```

Enter your:
- Username
- Password
- Email
- One-time password (from your email or authenticator)

Verify you're logged in:
```bash
npm whoami
# Should print your username
```

---

## STEP 7: Choose a Unique Package Name

Check if your name is available:
```bash
npm search react-theme-forge
```

If the name is taken, update `"name"` in `package.json`:
```json
{
  "name": "react-theme-forge-yourname"
}
```

Or use a scoped package (recommended for personal projects):
```json
{
  "name": "@yourusername/react-theme-forge"
}
```

> ⚠️ Scoped packages are private by default. To publish publicly, add this to package.json:
```json
{
  "publishConfig": {
    "access": "public"
  }
}
```

---

## STEP 8: Update package.json with Your Info

Open `package.json` and update:
```json
{
  "author": "Your Name <your@email.com>",
  "repository": {
    "type": "git",
    "url": "https://github.com/YOURUSERNAME/react-theme-forge"
  },
  "bugs": {
    "url": "https://github.com/YOURUSERNAME/react-theme-forge/issues"
  },
  "homepage": "https://github.com/YOURUSERNAME/react-theme-forge#readme"
}
```

---

## STEP 9: Create a GitHub Repository (Recommended)

```bash
git init
git add .
git commit -m "feat: initial release v1.0.0"
git branch -M main

# Create repo on github.com first, then:
git remote add origin https://github.com/YOURUSERNAME/react-theme-forge.git
git push -u origin main
```

---

## STEP 10: Create .npmignore

Create a `.npmignore` file so you don't publish unnecessary files:

```
# Development files — NOT included in published package
src/
__tests__/
node_modules/
*.log
.env
.eslintrc
jest.config.js
tsconfig.json
rollup.config.mjs
```

The `dist/`, `README.md`, and `package.json` will still be published
because they're listed in the `"files"` field of `package.json`.

---

## STEP 11: Dry Run (Preview What Gets Published)

```bash
npm publish --dry-run
```

You'll see a list of all files that would be published.
Make sure `dist/` is included and `src/`, `node_modules/` are NOT.

---

## STEP 12: Publish! 🎉

For a regular package:
```bash
npm publish
```

For a scoped package (public):
```bash
npm publish --access public
```

---

## STEP 13: Verify It's Live

```bash
npm info react-theme-forge
```

Or visit: https://www.npmjs.com/package/react-theme-forge

---

## STEP 14: Test Your Published Package

In a fresh React project:
```bash
npx create-react-app test-app --template typescript
cd test-app
npm install react-theme-forge
```

Then try importing:
```tsx
import { ThemeProvider, useTheme } from "react-theme-forge";
```

---

## Updating the Package (Future Releases)

```bash
# Patch release (bug fix): 1.0.0 → 1.0.1
npm version patch

# Minor release (new feature, backward compatible): 1.0.0 → 1.1.0
npm version minor

# Major release (breaking changes): 1.0.0 → 2.0.0
npm version major

# Then publish:
npm publish
```

The `npm version` command automatically:
- Updates the version in `package.json`
- Creates a git commit
- Creates a git tag (v1.0.1, etc.)

---

## Adding a GitHub Actions CI/CD (Optional but Recommended)

Create `.github/workflows/publish.yml`:

```yaml
name: Publish to npm

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm test
      - run: npm run build
      - run: npm publish --access public
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

In your GitHub repo settings → Secrets, add `NPM_TOKEN` from:
https://www.npmjs.com/settings/YOUR_USERNAME/tokens

---

## Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `403 Forbidden - You do not have permission` | Package name taken, change it |
| `You need to be logged in` | Run `npm login` again |
| `dist/ not found` | Run `npm run build` first |
| `Peer dependency warning` | User must install react themselves |
| `Scoped package 402 Payment Required` | Add `"publishConfig": { "access": "public" }` |

---

## 🎯 Your Package URL Will Be:

```
https://www.npmjs.com/package/react-theme-forge
```

Install command users will run:
```bash
npm install react-theme-forge
```
