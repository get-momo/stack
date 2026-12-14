const fs = require('fs');
const path = require('path');

// One entry per bench file: ./benchs/foo.js -> dist/foo.js
const entries = (dir, ext) =>
  Object.fromEntries(
    fs.readdirSync(dir)
      .filter((f) => path.extname(f) === ext)
      .map((f) => [path.basename(f, ext), `${dir}/${f}`]),
  );

module.exports = {
  mode: 'production',
  entry: entries('./benchs', '.js'),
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
  optimization: {
    // Don't minimize, as it's not used in the browser
    minimize: false,
  },
};
