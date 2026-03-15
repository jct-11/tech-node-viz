const { override, addWebpackModuleRule } = require('customize-cra');

module.exports = override(
  // 禁用source map警告
  (config) => {
    config.module.rules.forEach(rule => {
      if (rule.oneOf) {
        rule.oneOf.forEach(oneOf => {
          if (oneOf.use && oneOf.use.loader && oneOf.use.loader.includes('source-map-loader')) {
            oneOf.use.options = {
              ...oneOf.use.options,
              filterSourceMappingUrl: (url, resource) => {
                // 忽略node_modules中的source map
                if (resource.includes('node_modules')) {
                  return false;
                }
                return true;
              }
            };
          }
        });
      }
    });
    return config;
  }
);
