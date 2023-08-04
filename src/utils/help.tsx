import React from 'react'
import { BehaviorSubject } from 'rxjs'


export const state = {
  uploadData: new BehaviorSubject<any>({}),
  uploadResult: new BehaviorSubject<any>({})
}

const uploadPastePro = (frontfile, url, fileName, fileId, callBack: (data: any) => void, key: number | string, data: { [index: string]: any }) => {
  callBack({ fileId, state: 'init', progress: 0, url: '', msg: 'progress', fileName, key: fileId, status: <span style={{ color: '#1a90ff' }}>上传中</span> })
  console.log(data, 'dataObjectdataObject', fileName, frontfile)
  let token: any = localStorage.getItem('token')
  const { uploadResult } = state
  if (token) {
    token = JSON.parse(token)
  } else {
    return
  }
  return new Promise((success, error) => {
    var formData = new FormData();
    frontfile && formData.append("file", frontfile);
    console.log(data, 'dataObjectdataObject', '进入请求', '6666668888866688888')
    if (data) {
      for (let i in data) {
        // FIXME 这里最好是改成配置的
        // if (data[i]?.type === 'file' && data[i]) {
        //   data[i] = new File([fs.readFileSync(data[i]?.value as string)], data[i]?.options?.filename)
        // }

        console.log(i, 'dataObjectdataObject', data[i])
        formData.append(i, data[i]);
      }
    }
    var xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.onload = function () {
      // console.log(xhr.readyState, '6666668888866688888', xhr);
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          var data = JSON.parse(xhr.responseText);
          console.log(data, token, '6666668888866688888');
          if (data.code === 0) {
            uploadResult.next(data.data)
            callBack({ fileId, state: 'completed', progress: 100, url: data.data?.url, msg: data.msg, fileName, key: fileId, identification: key, res: data, status: data.code === 0 ? <span style={{ color: '#1a90ff' }}>上传完成</span> : <span style={{ color: '#F39C12' }}>服务器处理中</span> });
          } else {
            callBack({ fileId, state: 'interrupted', progress: 100, url: data.data?.url, msg: data.msg, fileName, key: fileId, identification: key, res: data, status: <span style={{ color: '#E74C3C' }}>传输错误</span> });
          }
        } else {
          callBack({ fileId, state: 'interrupted', progress: 100, url: '', msg: '', fileName, key: fileId, identification: key, res: {}, status: <span style={{ color: '#E74C3C' }}>传输错误</span> });
          error(xhr.statusText);
        }
      }
    };
    xhr.onerror = function (e) {
      // console.log(xhr.statusText, xhr, '6666668888866688888', 'error');
      callBack({ fileId, state: 'interrupted', progress: 100, url: '', msg: '', fileName, key: fileId, identification: key, res: {}, status: <span style={{ color: '#E74C3C' }}>传输错误</span> });
      error(xhr.statusText);
    };
    xhr.upload.onprogress = function (event) {
      // console.log(event.loaded, '6666668888866688888')
      // console.log(event.total, '6666668888866688888')
      if (event.lengthComputable) {
        var percent = Math.floor(event.loaded / event.total * 100);
        callBack({ fileId, state: 'progress', progress: percent === 100 ? 99 : percent, url: '', msg: 'progress', fileName, key: fileId, xhr, identification: key, status: percent === 100 ? <span style={{ color: '#F39C12' }}>服务器处理中</span> : <span style={{ color: '#1a90ff' }}>上传中</span> });
        // 设置进度显示
        console.log(percent, '这是进度', '6666668888866688888')
      }
    }
    xhr.setRequestHeader('Authorization', 'Bearer ' + token.token);
    xhr.setRequestHeader('token', token.token);
    xhr.send(formData);
  });
}

export {
  uploadPastePro
}
