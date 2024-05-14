import React, { useState, useEffect, useCallback } from 'react';
import { get } from 'src/utils/http';
import { getToken } from 'src/utils/cookie';
import styles from './index.less';
import { message } from 'antd';
import todoH5Png from 'src/assets/icons/todoH5.png';

const TodoListH5=()=> { 
  const [messageApi, contextHolder] = message.useMessage();
  const [todoList, setTodoList] = useState([]);

  useEffect(() => {
    let root = document.getElementById('root') as HTMLElement;
    root.style.height = '100%';
    let app = root.childNodes[0] as HTMLElement;
    app.style.height = '100%';
    initialApp();
  }, []);

  const initialApp = async () => {
    try {
      const res: any = await get('/todoList/menu/list');
      console.log('res:',res);
      if (res.code === 0 &&  res.data && res.data.length > 0 ) {
        setTodoList(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };
  const handleClick = (item: any) => {
    const { other_platform_link } = item;
    if (!other_platform_link) {
      messageApi.open({
        type: 'error',
        content: 'other_platform_link is null',
      });
      console.error('other_platform_link is null');
      return;
    }
    const token = getToken();
    window.location.href = item.other_platform_link + token;
  };
  return (
    <div className={styles.todoListH5}>
      {contextHolder}
      <div className={styles.topView}>
        {todoList.map((item) => (
          <div className={styles.tdItem} key={item.menu_id} onClick={() => handleClick(item)}>
            <div className={styles.tdItemContent}>
              <div className={styles.tdItemImg}>
                <img className={styles.todoH5Png} src={item.avatar} alt={item.name} />
              </div>
              <div className={styles.tdItemTitle} title={item.name}>{item.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default TodoListH5;