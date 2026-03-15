module.exports = {
  webpack: function(config, env) {
    // 完全禁用source map生成
    config.devtool = false;
    
    // 完全禁用警告和错误输出
    config.stats = 'none';
    
    // 禁用所有警告
    config.infrastructureLogging = {
      level: 'error'
    };
    
    // 添加自定义插件来忽略source map警告
    config.plugins.push({
      apply: (compiler) => {
        compiler.hooks.compilation.tap('IgnoreSourceMapWarnings', (compilation) => {
          compilation.hooks.buildModule.tap('IgnoreSourceMapWarnings', (module) => {
            module.warnings = [];
          });
        });
      }
    });
    
    return config;
  }
};
