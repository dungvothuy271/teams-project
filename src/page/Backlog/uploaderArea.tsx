import React, { useState, } from 'react'
import { v1 as uuidv1 } from 'uuid';
import { message, Spin } from 'antd';
import { uploadPastePro } from '../../utils/help'

const defaultOptions = {
  uploadFileServer: '/api/chat/group/file/upload',
  maxFileSize: 10, // 限制附件最大尺寸 10 mb
}

const Comments: React.FC<any> = (props) => {
  const { onClick, onChange, className, children } = props
  const [loading, setLoading] = useState(false)
  const [isUploaderActive, setUploaderActive] = useState(false)


  const handleUploadEvent = (files) => {
    if (!isUploaderActive) return;

    if (files?.length === 0) {
      console.log('没有文件数据')
    }

    else if (files?.length > 1) {
      message.error('一次只能上传一个文件')
    }

    else if (files[0].size > defaultOptions.maxFileSize * 1024 * 1024) {
      message.error(`文件大小不能超过${defaultOptions.maxFileSize}MB`)
    }

    else {
      const uuid = uuidv1()
      const file = files[0]
      setLoading(true)
      const uploadCallback = (uploadData) => {
        const { res, state } = uploadData
        if (state === 'progress') {
          console.log('上传中')
          return;
        }
        if (state === 'completed' && res?.code === 0) {
          setLoading(false)
          if (file.type.indexOf('image') > -1) {
            onChange({
              image2: {
                url: res.data.url
              },
              uuid: uuid
            })
          } else {
            onChange({
              file: {
                filename: file.name,
                size: file.size,
                url: res.data.url
              },
              uuid: uuid
            })
          }
        } else if (state === 'interrupted') {
          setLoading(false)
          message.error('文件上传失败',)
        }
      }

      uploadPastePro(
        file,
        '/api/chat/group/file/upload',
        file.name,
        uuid,
        uploadCallback,
        uuid,
        {}
      )
    }

  }

  return (
    <Spin spinning={loading}>
      <div
        id="drop-target"
        className={className}
        style={{
          border: `1px solid #eee`,
        }}
        onClick={(e) => {
          typeof onClick === 'function' && onClick(e)
          console.log('clk')
          setUploaderActive(true)
        }}
        onDrop={(e) => {
          const files = e.dataTransfer?.files
          handleUploadEvent(files)
        }}
        onPaste={(e) => {
          const items = e.clipboardData && e.clipboardData.items;
          const files = Array.from(items).filter(it => it.kind !== 'string').map(file => file.getAsFile())
          handleUploadEvent(files)
        }}
      >
        {children}
      </div>
    </Spin>
  )
}

export default Comments

