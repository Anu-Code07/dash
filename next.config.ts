import type { NextConfig } from "next";

// Every page reads live local data + the session cookie, so render on request.
// Re-enable cacheComponents later (with <Suspense> around dynamic parts) when moving to a real DB.
const nextConfig: NextConfig = {
  cacheComponents: false,
};

export default nextConfig;
