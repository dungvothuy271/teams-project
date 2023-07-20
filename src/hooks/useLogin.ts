import { useState, useEffect } from 'react';
import { sdkConfig, wxworkLogin, uniteLogin, onGetLoginParams } from 'src/login/config';
import { openAuth, backFetchQuery } from 'oauth-teams-ts/lib';

export interface IUseLoginHooks {
  (): { logged: boolean; checked: boolean };
}

export const checkAuthCbk = (cbk?: (status?: boolean) => void) => {
  const { wxworkParams, uniteParams } = onGetLoginParams(
    backFetchQuery(window.location.href) as any,
  );
  openAuth(
    sdkConfig,
    () => wxworkLogin(wxworkParams),
    () => uniteLogin(uniteParams),
    (e, text) => {
      console.log(e, text, 'e');
      // setLogged(e);
      cbk?.(e);
    },
  );
};

export const checkAuthToLogin = (cbk?: () => void) => {
  localStorage.clear();
  checkAuthCbk();
};

const useLoginHooks: IUseLoginHooks = () => {
  const [logged, setLogged] = useState<boolean>(false);
  const [checked, setChecked] = useState<boolean>(false);

  const checkAuth = () => {
    checkAuthCbk((e) => {
      setLogged(e);
      setChecked(true);
    });
  };

  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { logged, checked };
};

export default useLoginHooks;
