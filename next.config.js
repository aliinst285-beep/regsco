const isProd = process.env.NODE_ENV === 'production';
const base = isProd ? '/regsco' : '';
module.exports = { output: 'export', basePath: base, images: { unoptimized: true }, trailingSlash: true, env: { NEXT_PUBLIC_BASE: base } };
