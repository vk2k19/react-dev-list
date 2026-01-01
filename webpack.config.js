var path = require("path");

var BUILD_DIR = path.resolve(__dirname, "src/client/public");
var APP_DIR = path.resolve(__dirname, "src/client/app");
var PUBLIC = path.resolve(__dirname, "src/client");

var config = {
  mode: "development", // Explicitly set mode
  devtool: "source-map", // Valid Webpack 5 pattern
  entry: APP_DIR + "/index.jsx",
  output: {
    path: BUILD_DIR,
    filename: "bundle.js",
  },
  devServer: {
    static: PUBLIC, // Replaces 'contentBase'
    port: 3000,
    hot: true, // Replaces 'inline: true'
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/, // Added end-of-string anchor
        include: APP_DIR,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env", "@babel/preset-react"],
          },
        },
      },
      {
        test: /\.css$/,
        include: APP_DIR,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: {
              modules: {
                auto: /\.module\.css$/i,
                localIdentName: "[name]__[local]--[hash:base64:5]",
              },
            },
          },
        ],
      },
    ],
  },
  resolve: {
    extensions: [".js", ".jsx"], // Helps resolve imports without extensions
  },
};

module.exports = config;
