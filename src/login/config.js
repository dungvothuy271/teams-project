import { get, post } from '../utils/http';
export const { version } = require('../../package.json');

export const sdkConfig = {
  serverUrl: 'https://passport.osisbim.com',
  clientId: '390c24fdbbc52b47dae6',
  appName: 'Teams',
  organizationName: 'OSIS-Teams',
  redirectPath: window.location.href,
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
    Appid: 7,
    Platform: 'Web',
    Appname: sdkConfig.appName,
    State: state,
    Appversion: version,
    WxAppname: appname,
  };
  const uniteParams = {
    code,
    Appid: 7,
    Platform: 'Web',
    Appname: sdkConfig.appName,
    ClientId: sdkConfig.clientId,
    OrganizationName: sdkConfig.organizationName,
    State: state,
    Appversion: version,
  };
  return { wxworkParams, uniteParams };
};
