/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  webpack: (config) => {
    // On Windows, opening the project as "e:\..." while Node resolves "E:\..." makes
    // webpack's persistent cache log a harmless drive-letter casing warning on every
    // compile. Only surface real errors from webpack's infrastructure logger.
    config.infrastructureLogging = { ...config.infrastructureLogging, level: "error" };
    return config;
  },
};

export default nextConfig;
