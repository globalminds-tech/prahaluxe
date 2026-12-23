import { join } from "node:path";

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    // black and ivory only: see the file
    [join(process.cwd(), "postcss-ivory.cjs")]: {},
  },
};

export default config;
