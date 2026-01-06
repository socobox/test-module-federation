const NextFederationPlugin = require("@module-federation/nextjs-mf");

module.exports = {
    webpack(config, options) {
        config.plugins.push(
            new NextFederationPlugin({
                name: "host",
                filename: "static/chunks/remoteEntry.js", // ✅ add this
                remotes: {
                    remoteApp: "remoteApp@http://localhost:3001/remoteEntry.js",
                },
                shared: {
                    react: {singleton: true, requiredVersion: false, eager: true},
                    "react-dom": {singleton: true, requiredVersion: false, eager: true},
                    "react/jsx-runtime": {singleton: true, requiredVersion: false, eager: true},
                },
            })
        );

        return config;
    },
};
