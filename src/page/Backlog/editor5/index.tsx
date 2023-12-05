import React, { useState, useEffect } from 'react'
import { Editor, Toolbar } from '@wangeditor/editor-for-react'
import { IDomEditor, IEditorConfig, IToolbarConfig, Boot } from '@wangeditor/editor'
import '@wangeditor/editor/dist/css/style.css'
import attachmentModule, { AttachmentElement } from 'teams-editor-upload-plugin'

Boot.registerModule(attachmentModule)

const EditorNewVersion: React.FC<{ defaultHtml: string, seteditorContent: (html) => void }> = (props) => {
  const { defaultHtml, seteditorContent } = props
  const [editor, setEditor] = useState<IDomEditor | null>(null)   // TS 语法

  // 编辑器内容
  // const [html, setHtml] = useState('<p>hello</p>')

  // 模拟 ajax 请求，异步设置 html
  // useEffect(() => {
  //   setTimeout(() => {
  //     setHtml('<p>hello world</p>')
  //   }, 1500)
  // }, [])

  // 工具栏配置
  const toolbarConfig: Partial<IToolbarConfig> = {
    insertKeys: {
      index: 0, // 自定义插入的位置
      keys: ['uploadAttachment'], // “上传附件”菜单
    },
  }  // TS 语法
  // const toolbarConfig = { }                        // JS 语法

  // 编辑器配置
  const editorConfig: Partial<IEditorConfig> = {    // TS 语法
    // const editorConfig = {                         // JS 语法
    placeholder: '请输入内容...',
    hoverbarKeys: {
      attachment: {
        menuKeys: ['downloadAttachment'], // “下载附件”菜单
      },
    },
    MENU_CONF: {
      // “上传附件”菜单的配置
      uploadAttachment: {
        server: '/api/chat/group/image/upload', // 服务端地址
        timeout: 5 * 1000, // 5s

        fieldName: 'file',
        // meta: { token: 'xxx', a: 100 }, // 请求时附加的数据
        metaWithUrl: true, // meta 拼接到 url 上
        headers: { Accept: 'text/x-json', 'token': sessionStorage.getItem('token') },

        maxFileSize: 10 * 1024 * 1024, // 10M

        onBeforeUpload(file: File) {
          console.log('onBeforeUpload', file)
          return file // 上传 file 文件
          // return false // 会阻止上传
        },
        onProgress(progress: number) {
          console.log('onProgress', progress)
        },
        onSuccess(file: File, res: any) {
          console.log('onSuccess', file, res)
        },
        onFailed(file: File, res: any) {
          console.log('onFailed', file, res)
        },
        onError(file: File, err: Error, res: any) {
          console.error('onError', file, err, res)
        },

        // 插入到编辑器后的回调
        onInsertedAttachment(elem: AttachmentElement) {
          console.log('inserted attachment', elem)
        },
      },
      uploadImage: {
        server: '/api/chat/group/image/upload',
        timeout: 5 * 1000, // 5s

        fieldName: 'file',
        // meta: { token: 'xxx', a: 100 }, // 请求时附加的数据
        metaWithUrl: true, // meta 拼接到 url 上
        headers: { Accept: 'text/x-json', 'token': sessionStorage.getItem('token') },
        customInsert(res: any, insertFn: any) {  // TS 语法
        // customInsert(res, insertFn) {                  // JS 语法
            // res 即服务端的返回结果

            // 从 res 中找到 url alt href ，然后插入图片
            insertFn(res.url, res.name, res.url)
        }
      },
      uploadVideo: {
        server: '/api/chat/group/image/upload',
        timeout: 5 * 1000, // 5s

        fieldName: 'file',
        // meta: { token: 'xxx', a: 100 }, // 请求时附加的数据
        metaWithUrl: true, // meta 拼接到 url 上
        headers: { Accept: 'text/x-json', 'token': sessionStorage.getItem('token') },
        customInsert(res: any, insertFn: any) {  // TS 语法
          // customInsert(res, insertFn) {                  // JS 语法
            // res 即服务端的返回结果

            // 从 res 中找到 url alt href ，然后插入图片
            insertFn(res.url, res.name)
        }
      }
    },
  }

  // 及时销毁 editor ，重要！
  useEffect(() => {
    return () => {
      if (editor == null) return
      editor.destroy()
      setEditor(null)
    }
  }, [editor])

  return (
    <>
      <div style={{ border: '1px solid #ccc', zIndex: 100 }}>
        <Toolbar
          editor={editor}
          defaultConfig={toolbarConfig}
          mode="default"
          style={{ borderBottom: '1px solid #ccc' }}
        />
        <Editor
          defaultConfig={editorConfig}
          value={defaultHtml}
          onCreated={setEditor}
          onChange={editor => seteditorContent(editor.getHtml())}
          mode="default"
          style={{ height: '500px', overflowY: 'hidden' }}
        />
      </div>
    </>
  )
}

export default EditorNewVersion
