const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: [
    'vuetify'
  ],
  devServer: {
    port: 3000, // 👈 đổi port tại đây
    open: true  // tự động mở trình duyệt
  }
})
