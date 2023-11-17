import React, { useContext, useEffect, useState } from 'react';
import Frame from '../components/Frame';
import { HeaderContext } from '../context';

const Home = () => {
  const { data } = useContext(HeaderContext);
  const [frameData, setFrameData] = useState<
    Partial<{ src: string; url: string; isNotEncode: boolean }> | undefined
  >({});

  useEffect(() => {
    const { view_id, view_show_id } = data;
    if (!!view_id) {
      setFrameData(undefined);
      return;
    }
    const isCompany = view_show_id?.split('_')?.[1] === '-1';
    setFrameData(
      isCompany
        ? {
            src: 'https://public.osisbim.com/0000796d005217695edb8c0df10628fe/01_01.png',
            url: 'https://www.osisbim.com/teams-data/screen/company/businessAnalysis?logintoken=',
            isNotEncode: true,
          }
        : {
            src: 'https://public.osisbim.com/0000796d005217695edb8c0df10628fe/03_01.png',
            url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=1450&logintoken=',
          },
    );
  }, [data]);

  return (
    <div className="h-full">
      {frameData && (
        <Frame title="企业级" key="Home" {...(frameData as Required<typeof frameData>)}></Frame>
      )}
    </div>
  );
};

export default Home;
