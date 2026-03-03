/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    productionBrowserSourceMaps: true,
    transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
    images: {
        unoptimized: true,
        domains: ['fonts.gstatic.com'],
    },
    webpack: (config) => {
        config.externals = [...(config.externals || []), { canvas: 'canvas' }];
        return config;
    },
    trailingSlash: true,
    output: 'export',
};

export default nextConfig;
