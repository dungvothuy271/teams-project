import { Typography } from 'antd';
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Modal, Button, Space, Image} from 'antd'
import Editor from '../editor5';
import styles from './formEditor.less';

const Expandable = (props) => {
  const {
    text,
    maxHeight: propsMaxHeight,
    onClick,
  } = props

  const [maxHeight, setMaxHeight] = useState(propsMaxHeight)
  const ref = useRef(null)
  const [isOverflow, setIsOverflow] = useState(false)

  useLayoutEffect(() => {
    // setIsOverflow(ref.current && ref.current.scrollHeight > ref.current.clientHeight)
    setIsOverflow(ref.current && ref.current.scrollHeight > 60)
  }, [ref.current, text])

  const expanded = maxHeight === 'initial'
  const handleExpandBtnClick = (e) => {
    e.stopPropagation()
    setMaxHeight(expanded ? propsMaxHeight : 'initial')
  }
  return (
    <div style={{display: !text || text === '<br>' ?'none':'block'}}
         onClick={(e) => typeof onClick === 'function' && onClick(e)}
    >
      <div
        id='expandable'
        ref={ref}
        className={styles.expandableArea}
        title={'点击编辑'}
        style={{ maxHeight: maxHeight, overflow: 'hidden' }}
        dangerouslySetInnerHTML={{ __html: text }}
      />

      {
        isOverflow &&
        <Typography.Text className={styles.expandBtn} onClick={handleExpandBtnClick} style={{ color: '#007AEB' }}>
          {expanded ?
            <span style={{display: "flex", alignItems: 'center'}}>收起
              <img src="https://public.osisbim.com/icon/apps/todo/todo_up.png" alt='' style={{width: 14}} /></span>
            :
            <span style={{display: "flex", alignItems: 'center'}}>展开全部
              <img src="https://public.osisbim.com/icon/apps/todo/todo_down.png" alt='' style={{width: 14}} />
            </span>
          }
        </Typography.Text>
      }
    </div>
  )
}

const BacklogEditor: React.FC<any> = (props) => {
  const {
    // value 和 onChange 提供给表单使用
    value,
    onChange,

    // 由于以前的代码更新操作不通过监听表单触发, 所以通过onConfirm暴露出去避免和表单冲突
    onConfirm,
    mode,
  } = props

  const [editorContent, seteditorContent] = useState(value)
  const [imgUrl, setImgUrl] = useState<string>()
  const [imgVisible, setImgVisible] = useState<boolean>(false)
  const [showEditor, setShowEditor] = useState<boolean>(false)
  const [showLoading, setShowLoading] = useState<boolean>(false)
  const editorRef = useRef()

  const downloadFile = (url,fileName)=> {
    const x = new XMLHttpRequest()
    x.open("GET", url, true)
    x.responseType = 'blob'
    x.onload=function(e) {
      const url = window.URL.createObjectURL(x.response)
      const a = document.createElement('a')
      a.href = url
      a.target = '_blank'
      a.download = fileName
      a.click()
      a.remove()
    }
    x.send()
  }

  useEffect(() => {
    // 抽屉详情在切换不同任务时，需要重置编辑器内容为新任务的值
    (editorRef?.current as any)?.editor.txt.html(value)
    seteditorContent(value)
    // 上传图片的外层a标签
    const aNode: any = document.querySelectorAll("a[data-gallery]");
    for(const item of aNode){
      const src = item.getAttribute('href');
      item.removeAttribute('href');
      item.target = '_self';
      item.onclick =(e)=>{
        e.stopPropagation();
        // downloadFile(src, '图片');
        setImgUrl(src);
        setImgVisible(true);
      }
    }

    // 上传文件的标签
    const fileNode: any = document.querySelectorAll("a[contenteditable]");
    for(const item of fileNode){
      const url = item.getAttribute('id');
      const fileName = item.innerText;
      item.onclick =(e)=>{
        e.stopPropagation();
        downloadFile(url, fileName);
      }
    }

    // a标签跳转处理
    const editorNode = document.getElementById('expandable');
    const aList = editorNode?editorNode.getElementsByTagName('a'):[];
    for(const item of aList){
      if(!item.getAttribute('target')){
        const href = item.getAttribute('href')
        item.removeAttribute('href');
        item.onclick =(e)=>{
          e.stopPropagation();
          window.open(href)
        }
      }
    }
  }, [value])

  const handleCancel = () => {
    seteditorContent(value);
    setShowEditor(false);

    // 如果取消了，编辑器需要重置为传入值
    (editorRef?.current as any)?.editor.txt.html(value)
  }

  const handleConfirm = async () => {
    onChange && onChange(editorContent)

    if (onConfirm) {
      setShowLoading(true)
      const ret = await onConfirm(editorContent)
      setShowLoading(false)
      // 只有成功更新时关闭编辑器
      if (ret?.code === 0) {
        setShowEditor(false)
      }
    } else {
      setShowEditor(false)
    }
  }

  // 选中内容时不打开弹窗
  const openEditor = () =>{
    if(!window.getSelection().toString()){
      setShowEditor(true)
    }
  }

  return (
    <div>
      <div onClick={openEditor}>
        <Expandable
          text={value}
          maxHeight='60px'
          onClick={openEditor} />

        <div className={styles.editBtn} style={{display: value?'none':'block'}}>
          <span> 输入待办任务描述（必填，1000字以内）</span>
        </div>

        <Image
          width={200}
          style={{ display: 'none' }}
          src={imgUrl}
          preview={{
            visible: imgVisible,
            scaleStep: 0.5,
            src: imgUrl,
            onVisibleChange: (value) => {
              setImgVisible(value);
            },
          }}
        />
      </div>
      {
        showEditor &&
        <Modal
          wrapClassName={styles.formEditorWrap}
          closable={false}
          mask={false}
          width={'759px'}
          style={{
            top: mode === 'drawer' ? '0' : '100px',
            margin: mode === 'drawer' ? '0 0 0 auto' : 'auto'
          }}
          bodyStyle={{
            height: mode === 'drawer' ? '100vh' : '100%',
            overflowY: 'hidden',
            padding: '0px',
            borderRadius: '0 0 8px 8px'
          }}
          open={showEditor}
          zIndex={1001}
          footer={null}
        >
          <Editor
            // ref={editorRef}
            // isUploadFile={true}
            defaultHtml={value}
            // height={`calc(${mode === 'drawer' ? '100vh' : '520px'} - 72px - 36px)`}
            seteditorContent={(html) => {
              console.log('BacklogEditor', 'seteditorContent', html)
              seteditorContent(html)
            }}
            // uploadFileServer="/api/chat/group/image/upload"
            // maxFileSize={100000}
            // uploadImgServer="/api/chat/group/image/upload"
            // maxImgSize={20000}
            // menus={[
            //   'link', // 插入链接
            //   'list', // 列表
            //   'justify', // 对齐方式
            //   'image', // 插入图片
            // ]}
          />

          <div className={styles.footer}>
            <Button
              type='primary'
              loading={showLoading}
              disabled={editorContent === value}
              onClick={handleConfirm}>
              保存
            </Button>
            <Button className={styles.cancelBtn} onClick={handleCancel}>取消</Button>
          </div>
          {/* <div className={styles.mask} onClick={()=>{setShowEditor(false)}}/> */}
        </Modal >
      }
    </div >
  )
}

export default BacklogEditor;
