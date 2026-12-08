const dotenv = require("dotenv");
dotenv.config();
module.exports = {
  app: {
    name: "arktastic E commerce",
    apiURL: `${process.env.BASE_API_URL}`,
    serverURL: process.env.BASE_SERVER_URL,
    clientURL: process.env.BASE_CLIENT_URL,
    dashURL: process.env.DASH_URL,
    deliveryURL: process.env.DELIVERY_URL,
    deliveryClientURL: process.env.DELIVERY_CLIENT_URL,
  },
  storage: {
    storageId: process.env.STORAGE_ID,
    storageKey: process.env.STORAGE_KEY,
    bucket: "arktastic",
    region: "ap-southeast-2",
    folderName: process.env.STORAGE_FOLDER,
  },
  fileStorage: {
    directoryParentPath: process.env.FILE_STORAGE_PATH,
  },
  google: {
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
  },
  googleShop: {
    merchantID: process.env.GOOGLE_SHOP_MERCHANT_ID,
    apiKeyFileName: process.env.GOOGLE_SHOP_KEY_FILE_NAME,
    callbackURL: process.env.GOOGLE_SHOP_CALLBACK_URL,
  },
  facebook: {
    clientID: process.env.FACEBOOK_CLIENT_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    callbackURL: process.env.FACEBOOK_CALLBACK_URL,
  },
  port: process.env.PORT || 5001,
  mailer: {
    noReplyEmailId: "no-reply@arktastic.com",
    apiKey: process.env.SENDGRID_API_KEY,
    contactUrl: process.env.SENDGRID_CONTACT_URL,
    listId: process.env.SENDGRID_LIST_ID,
  },
  database: {
    url: process.env.MONGO_URI,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    tokenExp: "10d",
  },
  recaptcha: process.env.RECAPTCHA_SECRET,
  dataSpecific: {
    evertradeMerchantId: process.env.EVERTRADE_MERCHANT_ID,
    wwtechMerchantId: process.env.WWTECH_MERCHANT_ID,
    leamMerchantId: process.env.LEAM_MERCHANT_ID,
    wannaMerchantId: process.env.WANAN_MERCHANT_ID,
    koreanMerchantId: process.env.KOREAN_MERCHANT_ID,
    perfumeMerchantId: process.env.PERFUME_MERCHANT_ID,
    candleMerchantId: process.env.CANDLE_MERCHANT_ID,
    catchyTimeMerchantId: process.env.CATCHY_TIME_MERCHANT_ID,
    unlimitedStockLimit: process.env.UNLIMITED_STOCK_LIMIT,
  },
  environment: process.env.NODE_ENV,
  trustpilotEmailId: process.env.TRUST_PILOT_EMAIL_ID,
  wwtech: {
    url: process.env.WWTECH_URL,
    uid: process.env.WWTECH_UID,
    pid: process.env.WWTECH_PID,
    lid: process.env.WWTECH_LID,
    key: process.env.WWTECH_KEY,
    api_version: process.env.WWTECH_VERSION,
    username: process.env.WWTECH_USERNAME,
    password: process.env.WWTECH_PASSWORD,
  },
  evertrade: {
    fileName: process.env.EVERTRADE_FILENAME,
    host: process.env.EVERTRADE_HOST,
    catalogUsername: process.env.EVERTRADE_CATALOG_USERNAME,
    catalogPassword: process.env.EVERTRADE_CATALOG_PASSWORD,
    imageUsername: process.env.EVERTRADE_IMAGE_USERNAME,
    imagePassword: process.env.EVERTRADE_IMAGE_PASSWORD,
    orderUsername: process.env.EVERTRADE_ORDER_USERNAME,
    orderPassword: process.env.EVERTRADE_ORDER_PASSWORD,
  },

  sendle: {
    url: process.env.SENDLE_URL,
    id: process.env.SENDLE_ID,
    apiKey: process.env.SENDLE_API_KEY,
    privateKeyPath: process.env.SENDLE_PRIVATE_KEY_PATH,
  },
  leam: {
    url: process.env.LEAM_URL,
    apiKey: process.env.LEAM_API_KEY,
  },
  humm: {
    url: process.env.HUMM_URL,
    apiKey: process.env.HUMM_API_KEY,
    merchantNumber: process.env.HUMM_MERCHANT_NUMBER,
  },
  zip: {
    url: process.env.ZIP_URL,
    apiKey: process.env.ZIP_API_KEY,
    merchantId: process.env.ZIP_MERCHANT_ID,
  },
  telnyx: {
    url: process.env.TELNYX_URL,
    apiKey: process.env.TELNYX_API_KEY,
    messagingProfileId: process.env.TELNYX_MESSAGING_PROFILE_ID,
  },
  googleSheet: {
    url: process.env.GOOGLE_SHEET_URL,
    keyFileName: process.env.GOOGLE_SHEET_KEY_NAME,
    spreadSheetId: process.env.GOOGLE_SHEET_ID,
    facebookSpreadSheetId: process.env.FACEBOOK_GOOGLE_SHEET_ID,
  },
  arktasticDelivery: {
    apiKey: process.env.ARKTASTIC_DELIVERY_APIKEY,
    privateKey: process.env.ARKTASTIC_DELIVERY_PRIVATEKEY,
  },
  emailMarketing: {
    apiKey:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb21wYW55IjoiQXJrdGFzdGljIiwiYW5zIjoiZG9yYWVtb24iLCJpYXQiOjE2NjgxNDkyODl9.ziQIoaEAxSQjcvLiOIoMXH76YBru9GuPk9CI1yzxciI",
    url: process.env.ARK_MARKETING_URL,
  },
};
