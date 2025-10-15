import { defineOverridesPreferences } from '@vben/preferences';

/**
 * @description 项目配置文件
 * 只需要覆盖项目中的一部分配置，不需要的配置不用覆盖，会自动使用默认配置
 * !!! 更改配置后请清空缓存，否则可能不生效
 */
export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    name: import.meta.env.VITE_APP_TITLE,
    accessMode: 'backend', // 使用后端模式，从后端获取菜单
    defaultHomePath: '/dashboard/overview', // 默认首页路径
  },
  copyright: {
    enable: true,
    date: '2025',
    companyName: '北京市三检所',
    companySiteLink: '', // 可以填写公司网站链接
    icp: '', // 备案号，如需要可填写
    icpLink: '', // 备案链接
  },
  logo: {
    enable: true,
    fit: 'contain',
    source: '/favicon.ico', // 使用本地的favicon.svg
  },
});
