import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    output: process.env.NEXT_STANDALONE === '1' ? 'standalone' : undefined,
    outputFileTracingIncludes: {'/*': ['./src/backend/07_mailtemplates/**/*.{html,txt}']},
    allowedDevOrigins: ['3000--main--seppos--nicksaxer.dev.guildmarket.net'],
};

export default nextConfig;
