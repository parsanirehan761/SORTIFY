# SORTIFY

SORTIFY is a browser-based sorting visualizer and DSA study workspace by **Rehan Parsani**. It is built with React, Vite, and JavaScript; it does not require an application server or account.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Production and test commands:

```bash
npm test
npm run build
npm run preview
```

## Features

- Ten sorting visualizations with comparison, swap, access, and step counters; pause, resume, single-step, rewind, reset, and speed controls.
- Random and validated custom arrays, configurable size and value bounds, algorithm explanations, and complexity information.
- Side-by-side algorithm comparisons using equivalent copies of the input.
- Light and dark themes, keyboard shortcuts, responsive navigation, and preferences/progress saved in local storage.
- Learning lessons, an interactive minimum-swap exercise, and **100** categorized DSA questions with answers and mastery tracking.
- A local study bot that searches the 100-question bank, additional curated FAQs, and algorithm notes. It includes aliases for common phrasing and abbreviations. It is a transparent keyword matcher, not a generative AI service; use the dashboard’s floating bot icon for quick access.
- A six-language browser playground for JavaScript, Python, Java, C, C++, and C#. Source is not submitted to an online compiler API. Python and the experimental C/C++ and C# toolchains may download runtime/compiler files on first use; the browser caches these assets. Java is a supported subset, and C, C++, and C# are experimental with documented platform limitations. Compiler assets are served by jsDelivr by default, so an internet connection is needed the first time those runtimes are used.
- A floating DSA chat widget that searches Sortify’s local question bank and curated notes; use its link to open the full study-buddy page.

## Project layout

```text
src/
  algorithms/   Independent sorting implementations and algorithm tests
  components/   Reusable navigation, chat widget, visualization, controls, and statistics
  data/         100-question DSA bank
  hooks/        Sorting and theme hooks
  pages/        Dashboard, visualizer, comparison, learning, practice, tutor, compiler
  styles/       Theme variables and responsive application styles
  utils/        Array generation, validation, and step recording
```

## Correctness notes

The algorithm tests cover empty and one-element inputs, duplicates, negative values, reverse-ordered values, and the non-comparison algorithms' counters. `npm test` and the production build should pass before publishing changes. Tests increase confidence but cannot prove correctness for every possible input or browser.




# add image for checkout my website and my idea's
1. Dashboard
   <img width="1891" height="896" alt="Screenshot 2026-12-04 114612" src="https://github.com/user-attachments/assets/dff592ee-f49a-4e66-a189-eeb45659ff74" />
2. Algorithms
   <img width="1907" height="900" alt="Screenshot 2026-12-04 114623" src="https://github.com/user-attachments/assets/903013d2-93f9-455c-b447-d7f53b94fd81" />
3. Compare
   <img width="1900" height="922" alt="Screenshot 2026-12-04 114634" src="https://github.com/user-attachments/assets/080df0f3-e427-4b08-92b0-1193bbc79639" />
4. Learn
   <img width="1900" height="922" alt="Screenshot 2026-12-04 114646" src="https://github.com/user-attachments/assets/88d3b74d-15a3-464f-bf9f-ff13beccab2a" />
5. Practice 100 q/A
   <img width="1892" height="895" alt="Screenshot 2026-12-04 114659" src="https://github.com/user-attachments/assets/53adedf4-5d36-4ee6-a77d-59cba17da412" />
6. Ask bot
   <img width="1892" height="902" alt="Screenshot 2026-12-04 114712" src="https://github.com/user-attachments/assets/595be5dd-0c1b-49b4-868d-4b0188786982" />
7. Compiler
   <img width="1907" height="897" alt="Screenshot 2026-12-04 114735" src="https://github.com/user-attachments/assets/e703c37e-57f6-4d36-9bd3-f2b130e76d5d" />
8. Challenges
   <img width="1917" height="906" alt="Screenshot 2026-12-04 114749" src="https://github.com/user-attachments/assets/2536e102-ff13-4483-92ad-b39817b372f9" />

