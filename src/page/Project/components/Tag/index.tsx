import React, { useEffect, useState } from 'react';
import styles from './index.module.scss';
import ColorFun from 'color';

const Tag: React.FC<{ name: JSX.Element | string; isColor?: boolean; color?: string }> = ({
  name,
  isColor,
  color: baseColor,
}) => {
  const [color, setColor] = useState<string>('');
  useEffect(() => {
    try {
      setColor(ColorFun(baseColor).hex());
    } catch {
      setColor('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseColor]);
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
