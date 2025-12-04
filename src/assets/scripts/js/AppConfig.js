// コメント位置はPrettier対策
class AppConfig {
  //FIXME 本番設定に書き換えてください。
  /**
   * アプリケーションの定数値です。
   */
  APP_CONFIG = {
    MOCK_MODE: false,
    BASE_URL: 'http://localhost:8080/api/',
  };
  /**
   * APIのURLです。
   */

  /**
   * APIのURLです。
   */
  API_URL = {
    /**  ユーザ情報マスタ */
    USERS: `users`,
    COMPANIES: `companies`,
  };
}

export const appConfig = new AppConfig();
