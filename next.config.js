const isProd = process.env.NODE_ENV === 'production';
module.exports = { output: 'export', basePath: isProd ? '/regsco' : '', images: { unoptimized: true }, trailingSlash: true };
