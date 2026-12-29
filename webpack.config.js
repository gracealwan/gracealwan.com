const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { pages, pageTitle } = require('./src/pages.ts');

// Photos the page's own HTML starts loading, ahead of the bundle.
const PAGE_PHOTOS = { '/about': 'grace.webp', '/fitness': 'fitness.webp' };

module.exports = (_env, argv) => ({
  entry: './src/index.tsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    // Absolute, so pages in subfolders load the same bundle.
    publicPath: '/',
    clean: true,
  },
  resolve: { extensions: ['.ts', '.tsx', '.js'] },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          // Babel 8 picks dev vs prod JSX from its env, which otherwise defaults to
          // development and emits jsxDEV calls that React's production build lacks.
          options: { envName: argv.mode },
        },
      },
      {
        // css-loader treats *.module.css as CSS Modules (scoped class names).
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
      },
      {
        test: /\.woff2$/,
        type: 'asset/resource',
        generator: { filename: 'fonts/[name].[contenthash:8][ext]' },
      },
      {
        test: /\.(webp|svg)$/,
        type: 'asset/resource',
        generator: { filename: 'images/[name].[contenthash:8][ext]' },
      },
    ],
  },
  plugins: [
    // One HTML file per page (about/index.html and so on), all running the same bundle.
    ...pages.map(
      (page) =>
        new HtmlWebpackPlugin({
          template: './public/index.html',
          filename: path.posix.join('.', page.path, 'index.html'),
          title: pageTitle(page),
          photo: PAGE_PHOTOS[page.path],
        }),
    ),
    new MiniCssExtractPlugin(),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'public'),
    },
    port: 3000,
    historyApiFallback: true,
    // Stands in for api/feed.mjs, which only runs on Vercel.
    proxy: [
      {
        context: ['/api/feed'],
        target: 'https://gracealwan.substack.com',
        pathRewrite: { '^/api/feed': '/feed' },
        changeOrigin: true,
      },
    ],
  },
});
