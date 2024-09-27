import React, { useState, useEffect, useCallback } from 'react';
import { get } from 'src/utils/http';
import { getToken } from 'src/utils/cookie';
import styles from './index.less';
import { message } from 'antd';
import todoH5Png from 'src/assets/icons/todoH5.png';
import { isMobileOnly, isMobile } from 'react-device-detect';
import classNames from 'classnames';
import { getToDoListNum } from 'src/API/todoList';

// const getTokenUrl = (url: string, isEncode?: boolean) => {
//   const token = localStorage.getItem('token') || '{}';
//   return `${url}${url.includes('?') ? '' : '?'}${
//     !isEncode && url.endsWith('logintoken=') ? token : window.encodeURIComponent(token)
//   }`;
// };

export const getTokenUrl = (url: string) => {
  const urlData = new URL(url);
  // console.log(urlData);
  const token = localStorage.getItem('token') || '{}';
  const isEncode = !urlData.host.includes('osisbim.com');
  const { hash } = urlData;
  const hashSearchIndex = hash.indexOf('?');
  console.log(hash);
  console.log(hashSearchIndex);
  if (hashSearchIndex !== -1) {
    const [newHash, newSearch] = [
      hash.slice(0, hashSearchIndex),
      hash.slice(hashSearchIndex + 1, hash.length),
    ];
    urlData.hash = newHash;
    // console.log(hash.slice(0, hashSearchIndex));
    // urlData.searchParams = new URLSearchParams(newSearch);
    const newSearchParams = new URLSearchParams(newSearch);
    newSearchParams.forEach((value, key) => {
      urlData.searchParams.append(key, value);
    });
  }
  // console.log(urlData);
  urlData.searchParams.append('logintoken', isEncode ? global.encodeURIComponent(token) : token);
  return urlData.hash
    ? `${urlData.origin}${urlData.pathname}${urlData.hash}${urlData.search}`
    : urlData.href;
};

const TodoListH5 = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [todoList, setTodoList] = useState([]);

  useEffect(() => {
    let root = document.getElementById('root') as HTMLElement;
    root.style.height = '100%';
    let app = root.childNodes[0] as HTMLElement;
    app.style.height = '100%';
    initialApp();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [numList, setNumList] = useState<number[]>([]);
  const getNum = async (list: { name: string }[]) => {
    if (!list.length) return;
    try {
      const res = await Promise.allSettled(list.map(({ name }) => getToDoListNum(name)));
      setNumList(
        res.map((item) => (item.status === 'fulfilled' ? item.value?.data?.todo_num || 0 : 0)),
      );
    } catch {}
  };

  const initialApp = async () => {
    try {
      const res: any = await get('/todoList/menu/list');
      // console.log('res:', res);
      if (res.code === 0 && res.data && res.data.length > 0) {
        setTodoList(res.data);
        getNum(res.data || []);
      }
    } catch (err) {
      console.log(err);
    }
  };
  const handleClick = (item: any) => {
    const { other_platform_link, homepage_url } = item;
    // console.log(getTokenUrl(homepage_url || other_platform_link));
    // return;
    if (!isMobileOnly) {
      if (!homepage_url) {
        messageApi.open({
          type: 'error',
          content: 'homepage_url is null',
        });
        // console.error('homepage_url is null');
        return;
      }
      // console.log(getTokenUrl(homepage_url));
      // window.location.href = getTokenUrl(homepage_url);

      window.open(getTokenUrl(homepage_url), '_blank');

      return;
    }
    if (!other_platform_link) {
      messageApi.open({
        type: 'error',
        content: 'other_platform_link is null',
      });
      console.error('other_platform_link is null');
      return;
    }
    // const token = getToken();
    // window.location.href = getTokenUrl(item.other_platform_link);
    window.open(getTokenUrl(item.other_platform_link), '_blank');
  };
  return (
    <div
      className={classNames(styles.todoListH5, !isMobile ? styles.pcWrapper : styles.mobileWrapper)}
    >
      {contextHolder}
      <div
        className={classNames(
          styles.wrapperView,
          !isMobileOnly && styles.pcView,
          styles.withScroll,
        )}
      >
        <div className={classNames(styles.topView)}>
          {todoList.map((item, index) => (
            <div className={styles.tdItem} key={item.name} onClick={() => handleClick(item)}>
              <div className={styles.tdItemContent}>
                <div className={styles.tdItemImg}>
                  {!!numList[index] && <div className={styles.tdItemNum}>{numList[index]}</div>}
                  <img className={styles.todoH5Png} src={item.avatar} alt={item.display_name} />
                </div>
                <div className={styles.tdItemTitle} title={item.display_name}>
                  {item.display_name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default TodoListH5;
