export default {
  'src/**/*.{js,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],
  'src/**/*.{json,md,css}': ['prettier --write'],
  // Files outside `src/`. A pattern without a `/` would match `src/` files too and run twice.
  './*.{js,cjs,mjs,ts,json,md}': ['prettier --write'],
  '{docs,.claude,.github,.vscode}/**/*.{json,md}': ['prettier --write'],
};
