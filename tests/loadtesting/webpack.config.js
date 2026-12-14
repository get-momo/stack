const fs = require('fs');
const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');

// One entry per test file: ./tests/foo.ts -> dist/foo.js
const entries = (dir, ext) =>
  Object.fromEntries(
    fs.readdirSync(dir)
      .filter((f) => path.extname(f) === ext)
      .map((f) => [path.basename(f, ext), `${dir}/${f}`]),
  );

module.exports = {
  mode: 'production',
  entry: entries('./tests', '.ts'), // Generates multiple entry for each test
  output: {
    path: path.join(__dirname, 'dist'),
    libraryTarget: 'commonjs',
    filename: '[name].js',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'babel-loader',
        exclude: /node_modules/,
      },
    ],
  },
  target: 'web',
  externals: /^(k6|https?\:\/\/)(\/.*)?/,
  // Generate map files for compiled scripts
  devtool: "source-map",
  stats: {
    colors: true,
  },
  plugins: [
    // Copy assets to the destination folder
    // see `src/post-file-test.ts` for an test example using an asset
    new CopyPlugin({
      patterns: [{
        from: path.resolve(__dirname, 'assets'),
        noErrorOnMissing: true
      }],
    }),
  ],
  optimization: {
    // Don't minimize, as it's not used in the browser
    minimize: false,
  },
};
