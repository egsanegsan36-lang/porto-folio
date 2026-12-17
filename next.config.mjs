/** @type {import('next').NextConfig} */
const isPreview = process.env.BASE44_PREVIEW_MODE === '1';
const previewHostSuffix = process.env.BASE44_PUBLIC_HOST_SUFFIX;

// The preview proxy reaches the dev server through the public port host, so the
// dev-asset/HMR origin gate has to allow it. Only when the sandbox flag is
// exactly "1"; anywhere else the original behaviour (no extra origins) holds.
const allowedDevOrigins =
  isPreview && previewHostSuffix ? [`3000-${previewHostSuffix}`] : [];

const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ['better-sqlite3'],
  allowedDevOrigins,
  images: {
    // Uploaded covers are served by our own route handler.
    remotePatterns: [],
  },
};

export default nextConfig;
