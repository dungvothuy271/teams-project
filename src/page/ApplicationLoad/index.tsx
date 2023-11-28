import React, { useEffect } from 'react';
import { post } from '../../utils/http';
import { useSearchParams } from 'react-router-dom';
import { Spin, message } from 'antd';

export default function ApplicationLoad() {
  const [searchParams] = useSearchParams();
  useEffect(() => {
    searchParams.get('folder_id') && post('/v3/teamsFile/project/folder/get_url', {
      folder_id: Number(searchParams.get('folder_id')),
      group_role: 3
    }).then((res) => {
      if (res.code === 0 ) {
        // console.log(res.data, "res.datares.data")
        // const fetchUrl = new URLSearchParams(res.data)
        // const resultUrl = fetchUrl.size ? `${res.data}&logintoken=${localStorage.getItem("token")}` : `${res.data}?logintoken=${localStorage.getItem("token")}`;
        window.location.replace(res.data)
      } else {
        message.error(res.msg)
      }
    })
  }, [])
  return (
    <>
      <Spin>
        <div style={{ width: '100vw', height: '100vh' }}>
        </div>
      </Spin>
    </>
  );
}
