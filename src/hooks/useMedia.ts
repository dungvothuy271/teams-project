import { useEffect, useState } from 'react';
import useMediaQuery from 'use-media-antd-query';

const useMedia = () => {
  const colSize = useMediaQuery();

  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    setIsMobile(['xs', 'sm'].includes(colSize));
  }, [colSize]);
  return { isMobile };
};
export default useMedia;
