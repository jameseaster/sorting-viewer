<div align="center">
  <br>
  <h1>Sorting Viewer</h1>
  <a href="https://sorting-viewer.netlify.app/"><strong>https://sorting-viewer.netlify.app/</strong> </a>
</div>
<br>
<p align="center">
  <img src="https://img.shields.io/github/last-commit/jameseaster/sorting-viewer?style=plastic" alt="GitHub last commit">
  <img src="https://img.shields.io/github/languages/code-size/jameseaster/sorting-viewer?style=plastic" alt="GitHub code size in bytes">
  <img src="https://img.shields.io/badge/code_style-prettier-brightgreen.svg?style=plastic" alt="Code style prettier">
</p>

<h3 align="center">Select an algorithm and press play!</h3>

![app-screenshot](/public/screenshot.jpg)

<p align="center">
Sorting Viewer allows for a choice between 6 different algorithms, a variable data set size, and a short explanation of each visualization via the info button. The business logic for each algorithm is found in src/algorithms. The real challenge in this web app was manipulating timing and style changes in order to visualize the each algorithm in action. Hope you enjoy!
</p>

## Scripts

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

Other useful scripts:

```bash
npm run build         # type-check and build for production
npm run type-check    # run vue-tsc
npm run lint          # run ESLint
npm run format        # format with Prettier
npm run format:check  # check formatting
npm run test          # run Vitest in watch mode
npm run test:run      # run Vitest once
```

## Resources

- [Vue 3](https://vuejs.org/)
- [PrimeVue](https://primevue.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Vitest](https://vitest.dev/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)
