import React from 'react';
import styles from './index.module.scss';
import ColorFun from 'color';

const Tag: React.FC<{ name: JSX.Element | string; isColor?: boolean; color?: string }> = ({
  name,
  isColor,
  color,
}) => {
  return (
    <span
      className={`${styles['tag']} ${color ? styles['tag-color'] : ''}`}
      style={color ? { color, backgroundColor: ColorFun(color).fade(0.85).hexa() } : {}}
    >
      {name}
    </span>
  );
};

export default Tag;
