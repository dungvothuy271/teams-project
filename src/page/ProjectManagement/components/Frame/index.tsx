import React, { memo } from 'react';
import { getTokenUrl } from '../../common';

const Frame = memo(({ src, url, title }: { src: string; url: string; title: string }) => {
  const isTest = window.location.href.includes('test.osisbim.com');
  if (isTest) {
    return <img alt="" src={src} className="block w-full"></img>;
  }
  return (
    <iframe
      title={title}
      src={getTokenUrl(url)}
      style={{ width: '100%', height: '100%', border: 0 }}
    ></iframe>
  );
});

export default Frame;
