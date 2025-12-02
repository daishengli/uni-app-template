import { defineConfig } from "@uni-helper/unh";

/**
 * unh 配置文件
 * 更多配置请参考：https://uni-helper.js.org/unh/
 */
export default defineConfig({
  platform: {
    default: "h5",
    alias: {
      h5: ["w", "h"],
    },
  },
});
