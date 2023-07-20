const path = require('path')

module.exports = {
  // webpack 配置
  webpack: {
    // 配置别名
    alias: {
      // 约定：使用 @ 表示 src 文件所在路径
      '@': path.resolve(__dirname, 'src'),
      'src': path.resolve(__dirname, 'src'),
      "@workers": path.resolve(__dirname, 'src/workers'),
    },
    module: {
      rules: [
        {
          test: /\.worker\.ts$/,
          use: [
            {
              loader: 'worker-loader',
              options: {
                inline: 'fallback',
              },
            },
            {
              loader: 'ts-loader',
            },
          ],
        }
      ]
    }
  },
}