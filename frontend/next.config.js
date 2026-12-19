/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export' enables a fully static build (HTML/CSS/JS only)
  // which Render can serve as a Static Site — no Node server needed.
  output: 'export',

  // Required for static export: disable the built-in image optimisation
  // server (it needs a running Node process). Images still work; they just
  // won't be auto-resized on the fly.
  images: {
    unoptimized: true,
    domains: ['localhost'],
  },

  // Forward the backend URL into the client bundle at build time.
  // On Render, set NEXT_PUBLIC_API_URL to your backend Web Service URL.
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  },

  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve = config.resolve || {}
      config.resolve.fallback = config.resolve.fallback || {}
      config.resolve.fallback.fs = false
      config.resolve.fallback.path = false
      config.resolve.fallback.encoding = false
      config.resolve.fallback.http = false
      config.resolve.fallback.https = false
      config.resolve.fallback.stream = false
      config.resolve.fallback.zlib = false
      config.resolve.fallback.url = false
    }
    if (isServer) {
      config.externals = config.externals || []
      config.externals.push({ 'face-api.js': 'commonjs face-api.js' })
    }
    return config
  },
}

module.exports = nextConfig
