import React from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';

import Router from './router';
import './App.css';

function App() {
  return (
    <div className="App">
      <ConfigProvider locale={zhCN}>
        <Router />
      </ConfigProvider>
      {/* <div className={styles.card}>按钮</div> */}
    </div>
  );
}

export default App;
