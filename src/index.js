import React from 'react';
import ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import App from './App';
import { sdkConfig, wxworkLogin, uniteLogin, onGetLoginParams } from './login/config';
import { openAuth, backFetchQuery } from 'oauth-teams-ts/lib';
// import reportWebVitals from './reportWebVitals';
import './index.css';
import './public-path';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(process.env.PUBLIC_URL + '/service-worker.js')
      .then((registration) => {
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
      })
      .catch((error) => {
        console.log('ServiceWorker registration failed: ', error);
      });
  });
}

const { wxworkParams, uniteParams } = onGetLoginParams(backFetchQuery(window.location.href));

const container = document.getElementById('root');
const root = createRoot(container);
if (!window.__POWERED_BY_QIANKUN__) {
  const result = openAuth(
    sdkConfig,
    () => wxworkLogin(wxworkParams),
    () => uniteLogin(uniteParams),
    (e, text) => {
      console.log(e, text, 'e');
      render({});
    },
  );
  console.log('123456798', result);
}

setTimeout(() => {
  const p = document.createElement('div');
  p.style.position = 'fixed';
  p.style.top = '0';
  p.style.left = '0';
  p.style.zIndex = '9999';
  p.id = 'portal';

  document.body.appendChild(p);
}, 400)

function render(props) {
  console.log(props, "propsprops", props?.basePath)
  root.render(
    // <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter basename={window.__POWERED_BY_QIANKUN__ ? process.env.REACT_APP_TEAMSPROJECT : '/'}>
        <App />
      </BrowserRouter>
    </Provider>,
    // </React.StrictMode>,
  );
}

// if (!window.__POWERED_BY_QIANKUN__) {
//   render({});
// }

export async function bootstrap() {
  console.log('[react16] react app bootstraped');
}

export async function mount(props) {
  console.log('[react16] props from main framework', props);
  render(props);
}

export async function unmount(props) {
  const { container } = props;
  ReactDOM.unmountComponentAtNode(container ? container.querySelector('#root') : document.querySelector('#root'));
}


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
