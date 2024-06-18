import React from 'react'
import { BehaviorSubject } from 'rxjs'
import { Image } from 'antd';
import styles from './utils.less'
import { glideDataGridGh } from 'teams-react-datasheet-canvas/dist/src/App';
import day from 'dayjs';


const { GridCellKind } = glideDataGridGh;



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

const elementDictionarie = {
  'bulleted-list': (style, attributes, children) => <ul style={style} {...attributes}>
    {children}
  </ul>,
  'heading-one': (style, attributes, children) => <h1 style={style} {...attributes}>
    {children}
  </h1>,
  'heading-two': (style, attributes, children) => <h2 style={style} {...attributes}>
    {children}
  </h2>,
  'list-item': (style, attributes, children) => <li style={{ ...style }} {...attributes}>
    {children}
  </li>,
  'numbered-list': (style, attributes, children) => <ol className={styles.olList} style={{ ...style }} {...attributes}>
    {children}
  </ol>,
  'paragraph': (style, attributes, children) => <span style={{ ...style, display: 'block' }} {...attributes}>
    {children}
  </span>,
  'text': (style, children, msg) => <div style={{ ...style, display: 'block' }}>
    {
      msg.title && <span style={{ display: 'block' }} dangerouslySetInnerHTML={{ __html: msg.title }}></span>
    }
    {
      <span dangerouslySetInnerHTML={{ __html: children }}></span>
    }
  </div>,
  'title': (style, children, msg) => <div style={{ ...style, display: 'block' }}>
    {
      children && <span style={{ display: 'block' }} dangerouslySetInnerHTML={{ __html: children }}></span>
    }
    {
      msg.text && <span dangerouslySetInnerHTML={{ __html: msg.text }}></span>
    }
  </div>,
  'image2': (style={}, item) => {
    console.log(style, item, 'childrenchildrenchildren')
    return <Image className={styles.imageMessage} src={item.url} />
  },
  'file': (style={}, item) => {
    //console.log(style, item, 'childrenchildrenchildren')
    const suffix = item.filename.slice(item.filename.lastIndexOf('.')+1);
    let filetype = '';
    if(item.url){
      switch (suffix){
        case 'png': filetype = 'img'; break;
        case 'jpg': filetype = 'img'; break;
        case 'gif': filetype = 'img'; break;
        case 'ico': filetype = 'img'; break;
        case 'jpeg': filetype = 'img'; break;
        case 'xsl': filetype = 'excel'; break;
        case 'xslx': filetype = 'excel'; break;
        case 'pdf': filetype = 'pdf'; break;
        case 'exe': filetype = 'exe'; break;
        case 'doc': filetype = 'word'; break;
        case 'docx': filetype = 'word'; break;
        case 'ppt': filetype = 'ppt'; break;
        case 'pptx': filetype = 'ppt'; break;
        case 'zip': filetype = 'zip'; break;
        case 'txt': filetype = 'txt'; break;
        case 'inf': filetype = 'txt'; break;
        case 'jsjtg': filetype = 'txt'; break;
        case 'pem': filetype = 'txt'; break;
        case 'jfif': filetype = 'txt'; break;
        case 'msi': filetype = 'exe'; break;
        case 'gz': filetype = 'zip'; break;
        case 'rar': filetype = 'zip'; break;
        case 'mp3': filetype = 'audio'; break;
        case 'mkv': filetype = 'video'; break;
        case 'mp4': filetype = 'video'; break;
        case 'flv': filetype = 'video'; break;
        case 'rvt': filetype = 'design'; break;
        case 'rfa': filetype = 'design'; break;
        case 'cg': filetype = 'design'; break;
        case 'dmx': filetype = 'design'; break;
        case 'dwg': filetype = 'design'; break;
        case 'gis': filetype = 'design'; break;
        case 'glb': filetype = 'design'; break;
        case 'icd': filetype = 'design'; break;
        case 'rp': filetype = 'design'; break;
        case 'html': filetype = 'code'; break;
        case 'log': filetype = 'code'; break;
        case 'xml': filetype = 'code'; break;
        case 'kml': filetype = 'code'; break;
        case 'json': filetype = 'code'; break;
        case 'md': filetype = 'code'; break;
        case 'h': filetype = 'code'; break;
        case 'cpp': filetype = 'code'; break;
        default: filetype = 'bg_default';
      }
    }else{
      switch (suffix) {
        case 'zip':
          filetype = 'bg_zip';
          break;
        default:
          filetype = 'bg_default';
      }
    }
    const imgUrl = 'https://public.osisbim.com/icon/file/file_'+filetype+'.png';
    const loadImgUrl = 'https://public.osisbim.com/icon/file/file_uploading.png';
    let temp = item.size / (1024 * 1024)
    temp = Number(temp.toFixed(2))

    const downloadFile = (e,url,fileName)=> {
      e.stopPropagation();
      if(!url){
        return
      }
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

    return <div className={styles.fileBox} onClick={(e)=>downloadFile(e,item.url, item.filename)} style={{cursor: 'pointer'}}>
      <div className={styles.fileBoxTitle}>
        {/*<FileAdditionOne theme="outline" size="20" fill="#36cb67"/>*/}
        <img src={imgUrl} style={{width: 20}}/>
        {!item.url && <img src={loadImgUrl} style={{position: 'absolute', width: 20}}/>}
        <span className={styles.fileBoxName}>{item.filename}</span>
      </div>
      <span className={styles.fileBoxSize}>{temp}MB</span>
    </div>
  }
}

const ElementDom = ({ attributes = {}, children, element }) => {
  const style = { textAlign: element.align, listStyle: element.type === 'numbered-list' ? 'decimal' : 'disc' }
  console.log(element, 'elementelementelement', attributes, children)
  if (elementDictionarie[element.type]) {
    return elementDictionarie[element.type](style, attributes, children)
  } else {
    return <span style={{ ...style, display: 'block' }} {...attributes}>
      {children}
    </span>
  }
}

const Leaf = ({ attributes = {}, children, leaf }) => {
  console.log(attributes, children, leaf, '66666666')
  if (leaf.bold) {
    children = <strong>{children}</strong>
  }

  if (leaf.italic) {
    children = <em>{children}</em>
  }

  if (leaf.underline) {
    children = <u>{children}</u>
  }

  return <span {...attributes}>{children}</span>
}

const arrayToOption = (arr: { [key: string]: any }[], currentData: string) => {
  if (!Array.isArray(arr)) {
    return { resultArr: [], resultText: '' }
  }
  const currentDataArr = currentData.split(',');
  const resultArray = [];
  arr.forEach((item) => {
    if (currentDataArr.includes(String(item.value))) {
      resultArray.push(item.label);
    }
  })

  const resultText = resultArray.join(',');

  return { resultText }
}

const transferTable = (columns, item) => {
  const singleDataObj = {}
  columns.map((columnsObj) => {
    singleDataObj[columnsObj.id] = {
      kind: columnsObj.type && columnsObj.type === 'Custom' ? GridCellKind.Custom : GridCellKind[columnsObj.type],
      allowOverlay: !columnsObj.disabled,
      copyData: String(item[columnsObj.id]),
      readonly: columnsObj.disabled,
      singleCellText: columnsObj.label
    }

    if (columnsObj.type === 'Custom' && columnsObj.custom === 'button-cell') {
      singleDataObj[columnsObj.id].data = {
        kind: columnsObj.custom,
        backgroundColor: ["transparent", "transparent"],
        color: columnsObj.id === 'id' ? ["#000000", "#000000"] : ["#000000", "#007aeb"],
        borderColor: "transparent",
        borderRadius: 9,
        title:  '查看描述',
        // onClick: (e) => {
        //   // e.stopPropagation();
        //   getCard(singleDataObj)
        // },
      }

      if (columnsObj.id === 'id') {
        singleDataObj[columnsObj.id].data.iconColor = ["#000000", "#007AEB"]
        singleDataObj[columnsObj.id].data.iconTitle = "详情"
      }
    }

    if (columnsObj.type === 'Text') {
      singleDataObj[columnsObj.id].data = item[columnsObj.id] || ''
      singleDataObj[columnsObj.id].displayData = item[columnsObj.id] || ''
      singleDataObj[columnsObj.id].copyData = item[columnsObj.id] || ''
      singleDataObj[columnsObj.id].restrict = 300 || ''
    }

    if (columnsObj.type === 'Custom' && columnsObj.custom === 'number-input-cell') {
      singleDataObj[columnsObj.id].data = {
        kind: columnsObj.custom,
        data: item[columnsObj.id],
        displayData: String(item[columnsObj.id]),
      }
    }

    if (columnsObj.type === 'Custom' && (columnsObj.custom === 'antd-single-select' || columnsObj.custom === 'antd-multi-select')) {
      const selectOption = Array.isArray(columnsObj?.options) ? columnsObj?.options : columnsObj?.options()
      const labelText = arrayToOption(selectOption, String(item[columnsObj.id]))
      singleDataObj[columnsObj.id].data = {
        kind: columnsObj.custom,
        allowedValues: columnsObj?.options || [],
        data: item[columnsObj.id] ? String(item[columnsObj.id]) : '',
        displayData: labelText.resultText
      }
    }

    if (columnsObj.type === 'Custom' && columnsObj.custom === 'date-picker-cell') {
      singleDataObj[columnsObj.id].data = {
        kind: columnsObj.custom,
        displayDate: item[columnsObj.id] ? day(new Date(item[columnsObj.id])).format('YYYY/MM/DD') : day(new Date()).format('YYYY/MM/DD'),
        copyData: item[columnsObj.id] ? day(new Date(item[columnsObj.id])).format('YYYY/MM/DD') : day(new Date()).format('YYYY/MM/DD'),
        date: item[columnsObj.id],
        format: 'date'
      }
    }
  })

  return singleDataObj;
}

const shineMap = {
  'select': 'antd-single-select',
  'select_multiple': 'antd-multi-select',
  'button': 'button-cell',
  'number': 'number-input-cell'
}

const getColumns = (data: { [key: string] :any }) => {
  const newColumns = [];
  data.map((item) => {
    const isText = item.type === "text_multiple" || item.type === "text";
    const singleColumns = {
      title: item.title,
      id: item.key,
      custom: isText ? "" : shineMap[item.type],
      name: item.key,
      type: isText ? "Text" : "Custom",
      options: undefined,
      disabled: !item.unDisable,
      editable: item.editable,
    }
    if (item.type === "select" || item.type === "select_multiple") {
      if (item.options && item.options[0] && item.options[0].avatar) {
        item.options.map((optionItem) => {
          optionItem.img = optionItem.avatar
        })
      }
      singleColumns.options = item.options
    }
    newColumns.push(singleColumns)
  })

  return newColumns;
}

const mergeObject = (target, source) => {
  for (let key in source) {
    if (source.hasOwnProperty(key) && source[key] && target) {
      target[key] = source[key];
    }
  }
  return target;
}

const transferAllTable = (columns, data) => {
  console.log(data, 'singleItemsingleItem', columns);

  return data.map((item) => {
    const singleItem = transferTable(columns, item);
    return singleItem;
  })
}

export {
  uploadPastePro,
  elementDictionarie,
  ElementDom,
  Leaf,
  transferTable,
  mergeObject,
  getColumns,
  transferAllTable
}
