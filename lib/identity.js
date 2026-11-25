/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（MLN-TK · 小嗜宝 EosiPal · NCCN #32）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（mlneo-main）。
 * `API_PREFIX` 必须为包名 slug（mln-eo-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'mlneo-main'
export const PACKAGE_NAME = '@xyb-community/mln-eo-workbench'
export const API_PREFIX = 'mln-eo'
export const HOME_DIR = 'mln-eo'
export const DB_FILE = 'mln_eo_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7874
