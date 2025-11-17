// // // // const path = require("path");

// // // // module.exports = {
// // // //   entry: "./src/index.tsx",
// // // //   output: {
// // // //     path: path.resolve(__dirname, "dist"),
// // // //     filename: "bundle.js",
// // // //   },
// // // //   resolve: {
// // // //     extensions: [".ts", ".tsx", ".js"],
// // // //   },
// // // //   module: {
// // // //     rules: [
// // // //       {
// // // //         test: /\.(ts|tsx)$/,
// // // //         exclude: /node_modules/,
// // // //         use: "ts-loader"
// // // //       },
// // // //       {
// // // //         test: /\.css$/,
// // // //         use: ["style-loader", "css-loader"]
// // // //       },
// // // //       {
// // // //         test: /\.(js|jsx)$/,
// // // //         exclude: /node_modules/,
// // // //         use: {
// // // //           loader: "babel-loader",
// // // //           options: {
// // // //             presets: [
// // // //               "@babel/preset-env",
// // // //               "@babel/preset-react"
// // // //             ]
// // // //           }
// // // //         }
// // // //       }
// // // //     ]
// // // //   },
// // // //   devServer: {
// // // //     static: "./public",
// // // //     port: 3000
// // // //   }
// // // // };
// // // const path = require('path');

// // // module.exports = {
// // //   entry: './src/index.tsx', // your main file
// // //   output: {
// // //     path: path.resolve(__dirname, 'dist'),
// // //     filename: 'main.js', // bundled file
// // //     publicPath: '/',     // for dev server routing
// // //   },
// // //   resolve: {
// // //     extensions: ['.ts', '.tsx', '.js', '.jsx'],
// // //   },
// // //   module: {
// // //     rules: [
// // //       {
// // //         test: /\.(ts|tsx)$/,
// // //         use: 'ts-loader',
// // //         exclude: /node_modules/,
// // //       },
// // //       {
// // //         test: /\.css$/,
// // //         use: ['style-loader', 'css-loader', 'postcss-loader'], // Tailwind support
// // //       },
// // //     ],
// // //   },
// // //   devServer: {
// // //     static: './public', // serve static files
// // //     hot: true,
// // //     historyApiFallback: true, // for React Router
// // //     port: 8080,
// // //   },
// // //   mode: 'development',
// // // };

// // const path = require('path');

// // module.exports = {
// //   entry: './src/index.tsx', // your main file
// //   output: {
// //     path: path.resolve(__dirname, 'dist'),
// //     filename: 'main.js', // bundled file
// //     publicPath: '/',     // for dev server routing
// //   },
// //   resolve: {
// //     extensions: ['.ts', '.tsx', '.js', '.jsx'],
// //   },
// //   module: {
// //     rules: [
// //       {
// //         test: /\.(ts|tsx)$/,
// //         use: 'ts-loader',
// //         exclude: /node_modules/,
// //       },
// //       {
// //         test: /\.css$/,
// //         use: ['style-loader', 'css-loader', 'postcss-loader'], // Tailwind support
// //       },
// //     ],
// //   },
// //   devServer: {
// //     static: './public', // serve static files
// //     hot: true,
// //     historyApiFallback: true, // for React Router
// //     port: 3000,               // frontend port
// //     proxy: {
// //       '/api': 'http://localhost:5000', // forward API calls to backend
// //     },
// //   },
// //   mode: 'development',
// // };
// devServer: {
//   static: './public',
//   hot: true,
//   historyApiFallback: true,
//   port: 3000,
//   proxy: [
//     {
//       context: ['/api'],             // paths to proxy
//       target: 'http://localhost:5000', // backend URL
//       changeOrigin: true,            // needed for virtual hosted sites
//       secure: false,
//     }
//   ],
// },


const path = require('path');

module.exports = {
  entry: './src/index.tsx', // your main file
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js', // bundled file
    publicPath: '/',     // needed for dev server routing
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader', 'postcss-loader'], // Tailwind support
      },
    ],
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'public'),
    },
    hot: true,
    historyApiFallback: true, // for React Router
    port: 3000,               // frontend port
    proxy: [
      {
        context: ['/api'],
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    ],
  },
  mode: 'development',
};
