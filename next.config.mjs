/** @type {import('next').NextConfig} */
const nextConfig = {
    compiler: {
        styledComponents: {
            ssr: true
        },
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: "*",
            },
        ],
    },
    env: {
        NEXT_BACKEND_URL: process.env.NEXT_BACKEND_URL,
        NEXT_BACKEND_PROD_URL: process.env.NEXT_BACKEND_PROD_URL,
        NEXT_AUTH_SECRET: process.env.NEXTAUTH_SECRET
    }
};

export default nextConfig;
