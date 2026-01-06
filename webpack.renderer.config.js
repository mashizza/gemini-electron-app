const rules = require('./webpack.rules');
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  // Put your normal webpack config below here
  module: {
    rules,
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'styles-[contenthash:8].css',
    }),
  ],
  resolve: {
    alias: {
      '@styles': path.resolve(__dirname, 'styles/less'),
    },
  },
};
