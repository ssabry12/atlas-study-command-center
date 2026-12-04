/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  ...(isGitHubPages ? {
    output: 'export',
    basePath: '/atlas-study-command-center',
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
};
export default nextConfig;
