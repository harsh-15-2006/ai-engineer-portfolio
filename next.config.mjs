import { fileURLToPath } from "node:url";
import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Type errors now fail the build instead of being silently shipped.
  // The project already typechecks cleanly (npx tsc --noEmit).
  typescript: {
    ignoreBuildErrors: false,
  },
  // Pin the project root: a stray package-lock.json in the user folder
  // otherwise makes Next.js guess the wrong workspace root.
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
}

export default nextConfig
