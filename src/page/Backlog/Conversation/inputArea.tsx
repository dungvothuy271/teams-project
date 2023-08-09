import React, { useEffect, useState, useMemo, useCallback, useRef, Ref, PropsWithChildren } from 'react'
import ReactDOM from 'react-dom'
import * as IconPark from '@icon-park/react';
import { FolderUpload, PictureOne, History, EmotionHappy, FoldUpOne } from '@icon-park/react';
import { createEditor, Transforms, Editor, Element as SlateElement, Range } from 'slate'
import {
  Slate,
  Editable,
  withReact,
  ReactEditor,
  useSelected,
  useFocused,
  useSlate
} from 'slate-react'
import {Leaf, ElementDom, uploadPastePro } from '../../../utils/help'
import { message, Popover, Row, Col } from 'antd'
import { v1 as uuidv1 } from 'uuid';
import { cx, css } from '@emotion/css'
import { withHistory } from 'slate-history'
import styles from './inputArea.less'

type InputAreaProps = {
  inputHeight: number
  onEnter: (value: any) => void
  messageList: any[],
  foldUp:(e?: any) => void
}
type OrNull<T> = T | null

const initialValue = [
  {
    type: 'paragraph',
    children: [
      {
        text: ''
      },
    ]
  }
]

const LIST_TYPES = ['numbered-list', 'bulleted-list']
const TEXT_ALIGN_TYPES = ['left', 'center', 'right', 'justify']

export const Portal = ({ children }) => {
  return typeof document === 'object'
    ? ReactDOM.createPortal(children, document.body)
    : null
}

interface BaseProps {
  className: string
  [key: string]: unknown
}

export const Menu = React.forwardRef(
  (
    { className, ...props }: PropsWithChildren<BaseProps>,
    ref: Ref<OrNull<HTMLDivElement>>
  ) => (
    <div
      {...props}
      ref={ref}
      className={cx(
        className,
        css`
          & > * {
            display: inline-block;
          }
          & > * + * {
            margin-left: 15px;
          }
        `
      )}
    />
  )
)

const HoveringToolbar = () => {
  const ref = useRef<HTMLDivElement | null>()
  const editor = useSlate()
  const inFocus = useFocused()

  useEffect(() => {
    const el = ref.current
    const { selection } = editor

    if (!el) {
      return
    }

    if (
      !selection ||
      !inFocus ||
      Range.isCollapsed(selection) ||
      Editor.string(editor, selection) === ''
    ) {
      el.removeAttribute('style')
      return
    }

    const domSelection = window.getSelection()
    const domRange = domSelection.getRangeAt(0)
    const rect = domRange.getBoundingClientRect()
    el.style.opacity = '1'
    el.style.top = `${rect.top + window.pageYOffset - el.offsetHeight}px`
    el.style.left = `${rect.left +
      window.pageXOffset -
      el.offsetWidth / 2 +
      rect.width / 2}px`
  })

  return (
    <Portal>
      <Menu
        ref={ref}
        className={css`
          padding: 8px 7px 6px;
          position: absolute;
          z-index: 10;
          top: -10000px;
          left: -10000px;
          margin-top: -6px;
          opacity: 0.9;
          background-color: #222;
          border-radius: 4px;
          transition: opacity 0.75s;
        `}
        onMouseDown={e => {
          // prevent toolbar from taking focus away from editor
          e.preventDefault()
        }}
      >
        <MarkCall icon='TextBold' format='bold' type='mark' />
        <MarkCall icon='TextItalic' format='italic' type='mark' />
        <MarkCall icon='TextUnderline' format='underline' type='mark' />
        <MarkCall icon='H1' format='heading-one' type='block' />
        <MarkCall icon='H2' format='heading-two' type='block' />
        <MarkCall icon='ListNumbers' format='numbered-list' type='block' />
        <MarkCall icon='ListTwo' format='bulleted-list' type='block' />
      </Menu>
    </Portal>
  )
}

const MarkCall = ({ icon, format, type }) => {
  const editorSlate = useSlate()
  const DynamicIcon = IconPark[icon]

  return <DynamicIcon
    className={styles.parkIconInput}
    theme="outline"
    fill="#fff"
    onClick={event => {
      event.preventDefault()
      if (type === 'mark') {
        toggleMark(editorSlate, format)
      } else {
        toggleBlock(editorSlate, format)
      }
    }}
  />
}

const isMarkActive = (editor, format) => {
  const marks = Editor.marks(editor)
  return marks ? marks[format] === true : false
}

const toggleMark = (editor, format) => {
  const isActive = isMarkActive(editor, format)

  if (isActive) {
    Editor.removeMark(editor, format)
  } else {
    Editor.addMark(editor, format, true)
  }
}

const toggleBlock = (editor, format) => {
  console.log(editor, format, 'toggleBlocktoggleBlock')
  const isActive = isBlockActive(
    editor,
    format,
    TEXT_ALIGN_TYPES.includes(format) ? 'align' : 'type'
  )
  console.log(isActive, 'toggleBlocktoggleBlock')
  const isList = LIST_TYPES.includes(format)

  Transforms.unwrapNodes(editor, {
    match: (n) =>
      !Editor.isEditor(n) &&
      SlateElement.isElement(n) &&
      LIST_TYPES.includes((n as any).type) &&
      !TEXT_ALIGN_TYPES.includes(format),
    split: true,
  })
  let newProperties: any
  if (TEXT_ALIGN_TYPES.includes(format)) {
    newProperties = {
      align: isActive ? undefined : format,
    }
  } else {
    newProperties = {
      type: isActive ? 'paragraph' : isList ? 'list-item' : format,
    }
  }
  console.log(editor, newProperties, 'newPropertiesnewPropertiesnewProperties')
  Transforms.setNodes<SlateElement>(editor, newProperties)

  if (!isActive && isList) {
    const block = { type: format, children: [] }
    Transforms.wrapNodes(editor, block)
  }
}

const isBlockActive = (editor, format, blockType = 'type') => {
  const { selection } = editor
  if (!selection) return false

  const [match] = Array.from(
    Editor.nodes(editor, {
      at: Editor.unhangRange(editor, selection),
      match: n =>
        !Editor.isEditor(n) &&
        SlateElement.isElement(n) &&
        n[blockType] === format,
    })
  )

  return !!match
}

const InputArea: React.FC<InputAreaProps> = (props) => {
  let { inputHeight, onEnter, messageList, foldUp } = props
  const [value, setValue] = useState(initialValue)
  const editor = useMemo(() => withHistory(withReact(createEditor() as any)), [])
  const renderLeaf = useCallback(props => <Leaf {...props} />, [])
  const renderElement = useCallback(props => <ElementDom {...props} />, [])
  const uploadImage = useRef<HTMLInputElement>(null!)
  const useSlate = useRef<HTMLDivElement>(null!)

  const fileChange = (e, type) => {
    e.stopPropagation();
    const currentFile = e.target.files[0]
    onEnter(currentFile.name)
    const maxSize = 10 * 1024 * 1024
    const fileId = uuidv1()

    if (currentFile.size > maxSize) {
      message.error('文件大小不能超过10mb')
    }

    const uploadCallback = (uploadData) => {
      const res = uploadData?.res || {}
      if (res.code === 0) {
        if (type === 'file') {
          onEnter({
            file: {
              filename: currentFile.name,
              size: currentFile.size,
              url: res.data.url
            },
            uuid: fileId
          })
        } else {
          onEnter({
            image2: {
              url: res.data.url
            },
            uuid: fileId
          })
        }
      }

      if(res.code && res.code !== 0){
        message.error('上传失败')
        onEnter('error')
      }
    }

    uploadPastePro(currentFile, '/api/chat/group/file/upload', currentFile.name, fileId, uploadCallback, fileId, {})
    uploadImage.current.value = ''
  }

  useEffect(() => {
    if (inputHeight === 150) {
      console.log('messageListmessageList')
      ReactEditor.focus(editor)
    }
  }, [inputHeight])

  useEffect(() => {
    useSlate.current && useSlate.current.addEventListener('keydown', keydownDeal)

    return () => {
      useSlate.current && useSlate.current.removeEventListener('keydown', keydownDeal)
    }
  }, [value])

  const clearNode = () => {
    const [docStart, docEnd] = Editor.edges(editor, []);
    for (const node of editor.children) {
      editor.apply({ type: 'remove_node', path: [0], node });
    }
    editor.apply({ type: 'insert_node', path: [0], node: initialValue[0] });
    Transforms.select(editor, docStart);
  }

  const keydownDeal = (e) => {
    if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
      onEnter({
        message: value,
      })
      clearNode()
      e.preventDefault()
      e.stopPropagation()
    }
  }

  const emojiList = ["😀","😁","😂","😃","😄","😅","😆","😉","😊","🤣","😋","🤔","🤪","😐","😵","🤒","😎","😭","😱","👿"];

  const addEmoji = (e,emoji) =>{
    e.stopPropagation();
    editor.apply({
      type: 'insert_text',
      path: [0, 0],
      offset: 15,
      text: emoji
    })
  }

  return <div className={styles.inputAreaWrapper} style={{height: inputHeight}}>
    <div className={styles.toolList}>
      <div className={styles.toolListLeft}>
          <Popover placement="bottom" trigger="click" content={
            (<Row style={{width: 120}} gutter={[0,4]}>
              {emojiList.map((item,index)=>(
                <Col key={index} span={6} style={{cursor: "pointer"}} onClick={(e)=>{addEmoji(e,item)}}>{item}</Col>
              ))}
            </Row>)}>
            <EmotionHappy theme="outline" size={18} style={{marginRight: 8, paddingTop: 9}}/>
          </Popover>
          <div className={styles.toolListLeftWarpper}>
          <PictureOne className={styles.parkIconDefault} theme="outline" fill="#333" />
          <input className={styles.fileDom} type="file" accept="image/*" name="image" ref={uploadImage} onChange={(e) => fileChange(e, 'image')} />
        </div>
        <div className={styles.toolListLeftWarpper}>
          <FolderUpload className={styles.parkIconDefault} theme="outline" fill="#333" />
          <input className={styles.fileDom} type="file" name="file" ref={uploadImage} onChange={(e) => fileChange(e, 'file')} />
        </div>
        {/*{*/}
        {/*  inputHeight === 150 && <div className={styles.toolListLeftWarpper} style={{marginLeft: "auto", paddingTop: 9}}>*/}
        {/*    <FoldUpOne theme="outline" size={18} onClick={foldUp}/>*/}
        {/*  </div>*/}
        {/*}*/}
      </div>
      {/* <div className={styles.toolListRight}>
        <History className={styles.parkIconDefault} theme="outline" fill="#333" />
      </div> */}
    </div>
    <div ref={useSlate} className={styles.inputContent} style={{ height: `calc(${inputHeight}px - 50px)` }}>
      <Slate editor={editor} value={value} onChange={(value: any) => setValue(value)}>
        <HoveringToolbar />
        <Editable
          placeholder="请输入评论"
          style={{ height: '100%', width: '100%' }}
          renderLeaf={renderLeaf}
          renderElement={renderElement}
          onKeyDown={event => {
            if (!event.ctrlKey && !event.metaKey) return
            if (event.key === 'Enter') {
              editor.insertBreak()
              return
            }
          }}
        />
      </Slate>
    </div>
  </div>
}

export default InputArea
