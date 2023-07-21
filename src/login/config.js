import { get, post } from '../utils/http';
export const { version } = require('../../package.json');

export const sdkConfig = {
  serverUrl: process.env.REACT_APP_PASSPORT,
  clientId: process.env.REACT_APP_CLIENTID,
  appName: process.env.REACT_APP_APPNAME,
  organizationName: process.env.REACT_APP_ORGANIZATIONNAME,
  redirectPath: window.location.href
};
export const wxworkLogin = (params) => {
  return get(`/wxwork/login?${JSON.stringify(params)}`);
};
export function uniteLogin(params) {
  return post('/admin/user/auth/login/v3', params);
}

export const onGetLoginParams = ({ code, state, appname }) => {
  const wxworkParams = {
    code,
    Appid: Number(process.env.REACT_APP_APPID),
    Platform: process.env.REACT_APP_PLATFORM,
    Appname: sdkConfig.appName,
    State: state,
    Appversion: version,
    WxAppname: appname,
  };
  const uniteParams = {
    code,
    Appid: Number(process.env.REACT_APP_APPID),
    Platform: process.env.REACT_APP_PLATFORM,
    Appname: sdkConfig.appName,
    ClientId: sdkConfig.clientId,
    OrganizationName: sdkConfig.organizationName,
    State: state,
    Appversion: version,
  };
  return { wxworkParams, uniteParams };
};
