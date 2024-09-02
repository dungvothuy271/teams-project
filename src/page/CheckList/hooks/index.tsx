import { useIsomorphicLayoutEffect } from 'ahooks';
import { useEffect, useRef } from 'react';
import { isMobile } from 'react-device-detect';

export const useScrollGlobal = () => {
  useIsomorphicLayoutEffect(() => {
    const dataId = 'data-scroll-customer="self"';
    const innerCss = `/*定义滚动条高宽及背景 高宽分别对应横竖滚动条的尺寸*/
  .withScroll::-webkit-scrollbar {
    width: 6px;
    background-color: rgba(0, 0, 0, 0);
    cursor: pointer;
  }

  /*定义滚动条轨道 内阴影+圆角*/
  .withScroll::-webkit-scrollbar-track {
    -webkit-box-shadow: inset 0 0 0 rgba(0, 0, 0, 0);
    border-radius: 10px;
    background-color: rgba(0, 0, 0, 0);
  }

  /*定义滑块 内阴影+圆角*/
  .withScroll::-webkit-scrollbar-thumb {
    border-radius: 46px;
    cursor: pointer;
    // border: 2px solid rgba(0, 0, 0, 0);
    -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0);
    background-color: #cacaca;
  }`;
    // console.log(dataId);
    if (isMobile) return;
    const getStyleDom = document.querySelector(`style[${dataId}]`);
    if (!getStyleDom) {
      const styleDom = document.createElement('style');
      styleDom.dataset['scrollCustomer'] = 'self';
      styleDom.innerHTML = innerCss;
      document.head.append(styleDom);
    }
    return () => {
      const getStyleDom = document.querySelector(`style[${dataId}]`);
      if (getStyleDom) {
        getStyleDom.remove();
      }
    };
  }, []);
};

export const useScrollElement = () => {
  const domRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onEnter = (event: Event) => {
      console.log('enter', event, domRef.current, domRef.current.style.paddingRight);
      // if (event.target !== domRef.current) return;
      console.log('enter123');
      const element = domRef.current;
      const paddingRight = window.getComputedStyle(domRef.current).paddingRight;

      domRef.current.style.overflow = `auto`;
      // console.log(element.scrollHeight, element.clientHeight);
      if (element.scrollHeight > element.clientHeight) {
        domRef.current.style.paddingRight = `${Number(paddingRight.split('px')[0]) - 6}px`;
      }
    };
    const onLeave = () => {
      console.log('leave', domRef.current.style.paddingRight);
      domRef.current.style.paddingRight = '';
      domRef.current.style.overflow = `hidden`;
    };
    if (!domRef.current) return;
    if (isMobile) {
      domRef.current.style.overflow = 'auto';
      domRef.current.classList.add('withScroll');
      return;
    }
    domRef.current.style.overflow = 'hidden';
    domRef.current.classList.add('withScroll');
    domRef.current?.addEventListener('mouseover', onEnter, false);
    domRef.current?.addEventListener('mouseout', onLeave, false);
    return () => {
      if (!isMobile) {
        domRef.current?.removeEventListener('mouseover', onEnter, false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
        domRef.current?.removeEventListener('mouseout', onLeave, false);
      }
    };
  }, []);
  return domRef;
};
