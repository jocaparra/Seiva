import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const config = {
  output: "export", // site estático (pasta "out"), sem servidor
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) }, // há outros projetos em subpastas
};

export default config;
