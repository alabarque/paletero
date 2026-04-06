module.exports = function api(api) {
  api.cache(true);

  return {
    presets: ["babel-preset-expo", "nativewind/babel"],
    plugins: [
      [
        "module-resolver",
        {
          alias: {
            "@paletero/core": "../../packages/core/src",
            "@paletero/infrastructure": "../../packages/infrastructure/src"
          }
        }
      ]
    ]
  };
};
