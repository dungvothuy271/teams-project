import React, { Component } from 'react'
import Wangeditor from 'wangeditor'
import fileMenu from './fileMenu';
import { v1 as uuidv1 } from 'uuid';
import { message, Spin, Image } from 'antd';

let nowShowContent = false

export default class RcWangEdite extends Component {
  constructor(props) {
    super(props)
    this.containerRef = React.createRef();
    this.state = {
      isUploading: false, //是否正在上传附件或图片
      showImage: null
    }
  }

  // // 修改componentDidMount
  // componentDidMount = () => {
  //   console.log('index里的props===',this.props)
  //     const div = this.containerRef.current;
  //     const editor = new Wangeditor(div);
  //     console.log('editor创建===',editor,div)
  //     this.editor = editor;
  //     this.setCustomConfig();
  //     editor.create();
  //     editor.txt.html(this?.props?.defaultHtml)
  //     // 要放在editor实例化之后创建上传菜单
  //     fileMenu(editor, this.containerRef.current);
  // };

  componentDidMount = () => {
    console.log('editordid里的props===',this.props)
    this.initEditor(this.props)
    const that = this

    const editorDom = document.querySelector('.click-editor-image-mark')
    if (editorDom) {
      editorDom.onclick = function (event) {
        event = event || window.event;
        var target = event.target || event.srcElement,
          link = target.src ? target.parentNode : target,
          options = {index: link, event: event},
          links = this.getElementsByTagName('a');
        console.log(options, 'optionsoptions')
        if (link.href) {
          that.setState({
            showImage: link.href
          })
        }
      }
    }
  };

  // componentDidUpdate(nextProps) {
  //   console.log('editorupdate里的props===',this.props,nextProps)
  //   // this.initEditor(this.props);
  //   if (nextProps.showContent !== this.props.showContent && nextProps?.defaultHtml) {
  //     console.log('editorupdate里的props===componentDidUpdate',this.props,nextProps)
  //     nowShowContent = nextProps.showContent
  //     this.editor.txt.html(nextProps?.defaultHtml)
  //   }
  // }

  initEditor = (props) => {
    console.log('初始化editor===',props)
    const div = this.containerRef.current;
    const editor = new Wangeditor(div);
    this.editor = editor;
    this.setCustomConfig();
    editor.create();
    setTimeout(() => {
      let eds = document.getElementsByClassName('w-e-text-container')
      console.log(eds, 'editor创建===',editor,div)
      if (eds.length) {
        eds[0].style = eds[0].style.cssText + `height: ${this.props?.height || '500px'}`;
        eds[0].style = eds[0].style.cssText + 'border-bottom: none !important';
      }
    })

    const toolbar = document.getElementsByClassName('w-e-toolbar')[0];
    if (toolbar) {
      toolbar.style = toolbar.style.cssText + 'height: 56px;align-items: center';
    }

    const tooltip = document.getElementsByClassName('w-e-menu-tooltip');
    for(const item of tooltip){
      item.style = toolbar.style.cssText + 'display: none';
    }
    editor.txt.html(props?.defaultHtml)

    let domim = document.getElementsByClassName('ant-image')
    domim[0] && domim[0].remove();
    // 要放在editor实例化之后创建上传菜单
    props?.isUploadFile &&
    fileMenu(
      editor,
      this.containerRef.current,
      {
        uploadFileServer: props?.uploadFileServer, // 附件上传接口地址
        maxFileSize: props?.maxFileSize || 100000,  // 限制附件最大尺寸（单位：M）
      },
      this.changeUploading
    );
    // eds[0].addEventListener('drop', (e) =>{
    //   e.stopPropagation();
    //   e.preventDefault();
    //   console.log(300)
    // }, false);
    // 自定义图标
    // head
    const menu = document.getElementsByClassName('w-e-menu');
    try {
      document.querySelector("div[data-title='标题']").innerHTML =
      `<img src="https://public.osisbim.com/icon/plugins/editor/editor_heading.png" alt="" style="width: 16px"/>`;
      // bold
      document.querySelector("div[data-title='加粗']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_bold.png" alt="" style="width: 16px"/>`;
      // fontSize
      document.querySelector("div[data-title='字号']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_font.png" alt="" style="width: 16px"/>`;
      // strikeThrough
      document.querySelector("div[data-title='删除线']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_strikethrough.png" alt="" style="width: 16px"/>`;
      // underline
      document.querySelector("div[data-title='下划线']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_underline.png" alt="" style="width: 16px"/>`;
      //link
      document.querySelector("div[data-title='链接']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_link.png" alt="" style="width: 16px"/>`;
      // italic
      document.querySelector("div[data-title='斜体']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_italic.png" alt="" style="width: 16px"/>`;
      // list
      document.querySelector("div[data-title='序列']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_ul.png" alt="" style="width: 16px"/>`;
      // justify
      document.querySelector("div[data-title='对齐']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_align_left.png" alt="" style="width: 16px"/>`;
      // code
      document.querySelector("div[data-title='代码']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_code.png" alt="" style="width: 16px"/>`;
      // image
      document.querySelector("div[data-title='图片']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_img.png" alt="" style="width: 16px"/>`;
      // table
      document.querySelector("div[data-title='表格']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_align_table.png" alt="" style="width: 16px"/>`;
      // video
      document.querySelector("div[data-title='视频']").innerHTML =
        `<img src="https://public.osisbim.com/icon/plugins/editor/editor_video.png" alt="" style="width: 16px;color: #4da1f1"/>`;
    } catch (e) {
      console.log("document.querySelector error", e)
    }


    for(const item of menu){
      item.onmouseover = ()=>{
        item.firstElementChild.style = item.firstElementChild.style.cssText + 'color: #4da1f1';
      }
    }
  }

  changeUploading = (flag) => {
    this.setState({ isUploading: flag });
  }

  onChange = html => {
    console.log('此时的html====',html)
    this.props.onChange(html);
    this.props?.seteditorContent(html)
  };

  // setCustomConfig = () => {
  //   const { customConfig } = this.props
  //   console.log('这里的customConfig===',customConfig)
  //   this.editor.customConfig = {
  //     // 关闭粘贴内容中的样式
  //     pasteFilterStyle: false,
  //     // 忽略粘贴内容中的图片
  //     pasteIgnoreImg: true,
  //     // 上传图片到服务器
  //     uploadFileName: 'image', //设置文件上传的参数名称
  //     uploadImgServer: '/api/chat/group/image/upload', //设置上传文件的服务器路径
  //     uploadImgMaxSize: 10 * 1024 * 1024, // 将图片大小限制为 10M
  //     uploadImgHooks: {
  //       before: function(xhr, editor, files) {
  //         before && before(xhr, editor, files)
  //       },
  //       fail: function(xhr, editor, result) {
  //         fail && fail(xhr, editor, result)
  //       },
  //       error: function(xhr, editor) {
  //         error && error(xhr, editor)
  //       },
  //       timeout: function(xhr, editor) {
  //         timeout && timeout(xhr, editor)
  //       },
  //       customInsert: (insertImg, result) => {
  //         const { code, data, msg } = result
  //         if (code == 0) {
  //           insertImg('/CMMS' + data.image_url)
  //         } else {
  //           message.error(msg)
  //         }
  //       },
  //     },
  //     ...customConfig,
  //   }
  // }

  downloadFile = (url,fileName)=> {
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

  // 上传图片
  setCustomConfig = () => {
    const _this = this;
    const { customConfig } = this.props
    this.editor.config.menus = [
      'head',  // 标题
      'bold',  // 粗体
      'fontSize',  // 字号
      // 'fontName',  // 字体
      'italic',  // 斜体
      'underline',  // 下划线
      'strikeThrough',  // 删除线
      // 'foreColor',  // 文字颜色
      // 'backColor',  // 背景颜色
      'justify',  // 对齐方式
      'list',  // 列表
      'link',  // 插入链接
      'code',  // 插入代码
      // 'quote',  // 引用
      'table',  // 表格
      'image',  // 插入图片
      'video',  // 插入视频
      // 'undo',  // 撤销
      // 'redo'  // 重复
    ]
    this.editor.config.pasteFilterStyle = false;
    this.editor.config.showFullScreen = false;
    this.editor.config.pasteIgnoreImg = true;
    this.editor.config.uploadFileName = 'image';
    this.editor.config.uploadImgAccept = []
    this.editor.config.uploadImgServer = this.props?.uploadFileServer; //设置上传文件的服务器路径
    this.editor.config.uploadImgMaxSize = this.props?.maxFileSize * 1024 * 1024; // 将图片大小限制为 10M
    this.editor.config.uploadImgMaxLength = 1;
    this.editor.config.onchange = (html, text) => {
      console.log('设置config==', html, text, _this.editor.txt.text())
      _this.props.seteditorContent && _this.props.seteditorContent(html, _this.editor.txt.text())
      // 搜索所有a标签
      const editorNode = document.getElementsByClassName('w-e-text')[0];
      const aList = editorNode?editorNode.getElementsByTagName('a'):[];
      for(const item of aList){
        const target = item.getAttribute('target');
        if(!target){
          item.onclick =(e)=>{
            window.open(item.href)
          }
        }
        if(item.getAttribute('id')){
          item.setAttribute('contenteditable',false);
          item.onclick =()=>{
            this.downloadFile(item.getAttribute('id'), item.getAttribute('name'));
          }
        }
      }
    }

    // 粘贴钩子函数
    this.editor.txt.eventHooks.pasteEvents.push((e)=>{
      const clipboardData = e.clipboardData;
      if(clipboardData){
        const clipboardDataFiles = e.clipboardData.files;
        if(clipboardDataFiles && clipboardDataFiles.length){
          const files = clipboardDataFiles[0];
          const isJpgOrPng = files[0].type === 'image/jpeg' || files[0].type === 'image/png';
          if(isJpgOrPng){
            return;
          }
          _this.changeUploading(true);
          for (let file of files) {
            const name = file.name
            const size = file.size
            // chrome 低版本 name === undefined
            if (!name || !size) {
              _this.changeUploading(false);
              return;
            }
            if (maxImgSize * 1024 * 1024 < size) {
              // 上传附件过大
              message.warning('上传附件不可超过' + maxImgSize + 'M');
              _this.changeUploading(false);
              return;
            }
            // 验证通过的加入结果列表
            resultFiles.push(file);
          }
          console.log(resultFiles)
          if (resultFiles.length > maxLength) {
            message.warning('一次最多上传' + maxLength + '个文件');
            _this.changeUploading(false);
            return;
          }

          // files 是 input 中选中的文件列表
          const formData = new window.FormData();
          formData.append('file', files[0]);

          if (uploadImgServer && typeof uploadImgServer === 'string') {
            // 定义 xhr
            const xhr = new XMLHttpRequest()
            xhr.open('POST', uploadImgServer)
            // 设置超时
            xhr.timeout = timeout
            xhr.ontimeout = function () {
              message.error('上传图片超时')
            }
            // 监控 progress
            if (xhr.upload) {
              xhr.upload.onprogress = function (e) {
                let percent = void 0
                // 进度条
                if (e.lengthComputable) {
                  percent = e.loaded / e.total
                  console.log('上传进度：', percent);
                }
              }
            }
            // 返回数据
            xhr.onreadystatechange = function () {
              let result = void 0
              if (xhr.readyState === 4) {
                if (xhr.status < 200 || xhr.status >= 300) {
                  message.error('上传失败');
                  _this.changeUploading(false);
                  resultFiles = [];
                  return;
                }
                result = xhr.responseText
                if ((typeof result === 'undefined' ? 'undefined' : typeof result) !== 'object') {
                  try {
                    result = JSON.parse(result)
                  } catch (ex) {
                    message.error('上传失败');
                    _this.changeUploading(false);
                    resultFiles = [];
                    return;
                  }
                }
                const res = result || []
                console.log('上传结束？？？',res,_this.editor)
                if (res?.status == 'done') {
                  // 上传代码返回结果之后，将图片插入到编辑器中
                  // insert(res?.url || '');
                  let aNode = '<p><a id=' + res.url + ' target="_self" name="'+files[0].name+'">' + files[0].name + '</a></p>';
                  _this.editor.txt.append(aNode);
                  _this.changeUploading(false);
                  //调用customconfig里的onchange改变值
                  _this.editor.cmd.do(aNode, '<p>'+aNode+'</p>');
                  resultFiles = [];
                }
              }
            }
            // 自定义 headers
            xhr.setRequestHeader('token', sessionStorage.getItem('token'));

            // 跨域传 cookie
            xhr.withCredentials = false
            // 发送请求
            xhr.send(formData);
          }
        }
      }

      //w-e-text
      //console.log(window.clipboardData.getData())
    })
    // this.editor.txt.eventHooks.dropEvents.push(()=>{
    //   console.log(291)
    //   console.log(window.clipboardData.getData())
    // })

    this.editor.config.onblur = (newHtml) => {
      _this.props.seteditorContent && _this.props.seteditorContent(newHtml, _this.editor.txt.text())
      _this.props.onBlur && _this.props.onBlur(newHtml, _this.editor.txt.text())
    }

    // this.editor.config = {
    //   menus: [
    //     'head',  // 标题
    //     'bold',  // 粗体
    //     'fontSize',  // 字号
    //     // 'fontName',  // 字体
    //     // 'italic',  // 斜体
    //     'underline',  // 下划线
    //     // 'strikeThrough',  // 删除线
    //     // 'foreColor',  // 文字颜色
    //     // 'backColor',  // 背景颜色
    //     'link',  // 插入链接
    //     'list',  // 列表
    //     'justify',  // 对齐方式
    //     // 'quote',  // 引用
    //     'image',  // 插入图片
    //     'table',  // 表格
    //     'video',  // 插入视频
    //     // 'code',  // 插入代码
    //     // 'undo',  // 撤销
    //     // 'redo'  // 重复
    //   ],
    //   // 关闭粘贴内容中的样式
    //   pasteFilterStyle: false,
    //   // 忽略粘贴内容中的图片
    //   pasteIgnoreImg: true,
    //   // 上传图片到服务器
    //   uploadFileName: 'image', //设置文件上传的参数名称
    //   uploadImgServer: this.props?.uploadFileServer, //设置上传文件的服务器路径
    //   uploadImgMaxSize: this.props?.maxFileSize * 1024 * 1024, // 将图片大小限制为 10M
    //   uploadImgMaxLength: 1,
    //   onchange: (html, text) => {
    //     console.log('设置config==', html, text, _this.editor.txt.text())
    //     _this.props.seteditorContent && _this.props.seteditorContent(html, _this.editor.txt.text())
    //   },
    //   onblur: function (newHtml) {
    //     console.log('onblur', newHtml) // 获取最新的 html 内容
    //     _this.props.seteditorContent && _this.props.seteditorContent(newHtml, _this.editor.txt.text())
    //     _this.props.onBlur && _this.props.onBlur(newHtml, _this.editor.txt.text())
    //   },
    //   ...customConfig,
    // }

    const uploadImgServer = this.props?.uploadImgServer; // 上传图片的地址
    const maxLength = 1; // 限制每次最多上传图片的个数
    const maxImgSize = this.props?.maxFileSize; // 上传图片的最大大小（单位：M）
    const timeout = 1 * 60 * 1000 // 超时 1min
    let resultFiles = [];

    // // this.editor.config.uploadImgMaxSize = maxImgSize * 1024 * 1024; // 上传图片大小2M
    // this.editor.config.uploadImgMaxLength = maxLength; // 限制一次最多上传 1 张图片
    this.editor.config.customUploadImg = function (files, insert) { //上传图片demo
      _this.changeUploading(true);
      for (let file of files) {
        const name = file.name
        const size = file.size
        // chrome 低版本 name === undefined
        if (!name || !size) {
          _this.changeUploading(false);
          return;
        }
        if (maxImgSize * 1024 * 1024 < size) {
          // 上传附件过大
          message.warning('上传附件不可超过' + maxImgSize + 'M');
          _this.changeUploading(false);
          return;
        }
        // 验证通过的加入结果列表
        resultFiles.push(file);
      }
      console.log(resultFiles)
      if (resultFiles.length > maxLength) {
        message.warning('一次最多上传' + maxLength + '个文件');
        _this.changeUploading(false);
        return;
      }

      // files 是 input 中选中的文件列表
      const formData = new window.FormData();
      formData.append('file', files[0]);

      if (uploadImgServer && typeof uploadImgServer === 'string') {
        // 定义 xhr
        const xhr = new XMLHttpRequest()
        xhr.open('POST', uploadImgServer)
        // 设置超时
        xhr.timeout = timeout
        xhr.ontimeout = function () {
          message.error('上传图片超时')
        }
        // 监控 progress
        if (xhr.upload) {
          xhr.upload.onprogress = function (e) {
            let percent = void 0
            // 进度条
            if (e.lengthComputable) {
              percent = e.loaded / e.total
              console.log('上传进度：', percent);
            }
          }
        }
        // 返回数据
        xhr.onreadystatechange = function () {
          let result = void 0
          if (xhr.readyState === 4) {
            if (xhr.status < 200 || xhr.status >= 300) {
              message.error('上传失败');
              _this.changeUploading(false);
              resultFiles = [];
              return;
            }
            result = xhr.responseText
            if ((typeof result === 'undefined' ? 'undefined' : typeof result) !== 'object') {
              try {
                result = JSON.parse(result)
              } catch (ex) {
                message.error('上传失败');
                _this.changeUploading(false);
                resultFiles = [];
                return;
              }
            }
            const res = result || []
            console.log('上传结束？？？',res,_this.editor)
            const isJpgOrPng = files[0].type === 'image/jpeg' || files[0].type === 'image/png';
            if (res?.status == 'done') {
              // 上传代码返回结果之后，将图片插入到编辑器中
              // insert(res?.url || '');
              if(isJpgOrPng){
                let aNode = '<p><a data-gallery=' + uuidv1() + ' href=' + res.url + ' target="_blank"><img style="max-width: 150px" src=' + res.url + ' alt="" ></img></a></p>';
                // _this.editor.txt.append(aNode);
                _this.editor.cmd.do('insertHTML', aNode)
                //调用customconfig里的onchange改变值
                // _this.editor.cmd.do(aNode, '<p>'+aNode+'</p>');
                // document.insertHTML(aNode)
                //设置loading旋转消失
                _this.changeUploading(false);
              }else{
                let aNode = '<p><a id=' + res.url + ' target="_self" name="'+files[0].name+'">' + files[0].name + '</a></p>';
                _this.editor.txt.append(aNode);
                _this.changeUploading(false);
                //调用customconfig里的onchange改变值
                _this.editor.cmd.do(aNode, '<p>'+aNode+'</p>');
              }
              resultFiles = [];
            }
          }
        }
        // 自定义 headers
        xhr.setRequestHeader('token', sessionStorage.getItem('token'));

        // 跨域传 cookie
        xhr.withCredentials = false
        // 发送请求
        xhr.send(formData);
      }
    };
  };

  render() {
    const { showImage } = this.state
    console.log(this.props, 'renderrenderrenderrender', showImage)
    return (
      <Spin spinning={this.state.isUploading} tip={"上传中……"}>
        <div ref={this.containerRef} class="click-editor-image-mark" />
        <Image
          style={{ display: 'none' }}
          src={showImage}
          preview={{
            visible: showImage ? true : false,
            src: showImage,
            onVisibleChange: value => {
              console.log(value, 'optionsoptions')
              this.setState({
                showImage: null
              })
            },
          }}
        />
      </Spin>
    );
  }
}
