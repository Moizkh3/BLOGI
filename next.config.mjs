/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'images.unsplash.com', // for your blog images
      'www.w3.org',          // for your SVG logo if using next/image
      'www.prebuiltui.com'
    ],
  },
};

export default nextConfig;
