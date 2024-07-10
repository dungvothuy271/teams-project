import React from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';

import Router from './router';
import './App.css';

import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import moment from 'moment';
import 'moment/locale/zh-cn';

moment.locale('zh-cn');

dayjs.locale('zh-cn');

function App() {
  return (
    <div className="App">
      <ConfigProvider
        locale={zhCN}
        theme={{
          token: {
            colorTextDisabled: '#595959',
          },
        }}
      >
        <Router />
      </ConfigProvider>
      {/* <div className={styles.card}>按钮</div> */}
    </div>
  );
}

export default App;
