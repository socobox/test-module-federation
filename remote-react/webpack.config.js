const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
    entry: "./src/index.js",
    mode: "development",

    output: {
        publicPath: "http://localhost:3001/", // ✅ important for chunk URLs
    },

    devServer: {
        port: 3001,
        headers: {
            "Access-Control-Allow-Origin": "*",
        },
        hot: true,
    },

    module: {
        rules: [
            {
                test: /\.jsx?$/,
                loader: "babel-loader",
                options: { presets: ["@babel/preset-react"] },
            },
        ],
    },

    plugins: [
        new ModuleFederationPlugin({
            name: "remoteApp",
            filename: "remoteEntry.js",
            exposes: {
                "./Widget": "./src/Widget",
            },
            shared: {
                react: { singleton: true, requiredVersion: false },
                "react-dom": { singleton: true, requiredVersion: false },
                "react/jsx-runtime": { singleton: true, requiredVersion: false },
            },
        }),
    ],
};
