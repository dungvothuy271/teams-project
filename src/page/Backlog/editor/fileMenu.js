import uploadFile from './uploadFile';

/**
 * 扩展 上传附件的功能
  editor: wangEdit的实例
  editorSelector: wangEdit挂载点的节点
  options: 一些配置
*/
export default (editor, editorSelector, options, changeUploading) => {
  editor.fileMenu = {
    init: function (editor, editorSelector) {
      const div = document.createElement('div');
      div.className = 'w-e-menu';
      div.style.position = 'relative';
      div.style.height = '32px'
      div.setAttribute('data-title', '附件');
      const rdn = new Date().getTime();
      div.onclick = function () {
        document.getElementById(`up-${rdn}`).click();
      }

      const input = document.createElement('input');
      input.style.position = 'absolute';
      input.style.top = '4px';
      input.style.left = '0px';
      input.style.width = '36px';
      input.style.height = '36px';
      input.style.zIndex = 10;
      input.style.visibility = 'hidden';
      input.type = 'file';
      input.name = 'file';
      input.id = `up-${rdn}`;
      input.className = 'upload-file-input';

      div.innerHTML = `<div class="upload-file-span" style="position:absolute;top:0px;left:0px;width: 100px;
        display: flex;align-items: center;height:31px;z-index:20;background:#ffffff;">
            <span style="height: 16px;border-inline-start: 1px solid rgba(5, 5, 5, 0.06);border-top: 0;margin: 0 8px"></span>
<!--            <svg width="17" height="17" viewBox="0 0 48 48" fill="none" style="margin-right: 8px"-->
<!--    xmlns="http://www.w3.org/2000/svg"><path d="M24.7073 9.56521L9.85801 24.4145C6.34329 27.9292 6.34329 33.6277 9.85801-->
<!--    37.1424V37.1424C13.3727 40.6571 19.0712 40.6571 22.5859 37.1424L40.2636 19.4647C42.6067 17.1216 42.6067 13.3226 40.2636-->
<!--    10.9794V10.9794C37.9205 8.63628 34.1215 8.63628 31.7783 10.9794L14.1007 28.6571C12.9291 29.8287 12.9291 31.7282 14.1007-->
<!--    32.8997V32.8997C15.2722 34.0713 17.1717 34.0713 18.3433 32.8997L33.1925 18.0505" stroke="#333" stroke-width="4"-->
<!--    stroke-linecap="round" stroke-linejoin="round"/></svg>-->
    <img src="https://public.osisbim.com/icon/plugins/editor/editor_attachment.png" alt="" style="width: 16px;margin-right: 8px"/>
    添加附件</div>`;
      div.appendChild(input);
      const divToolbar = document.getElementsByClassName('w-e-toolbar')[0];
      if (divToolbar) {
        divToolbar.style.flexWrap = 'wrap'
        divToolbar.append(div);
      }

      input.onchange = e => {
        changeUploading(true);
        // 使用uploadFile上传文件
        uploadFile(e.target.files, {
          uploadFileServer: options?.uploadFileServer, // 附件上传接口地址
          maxFileSize: options?.maxFileSize, //限制附件最大尺寸
          onOk: data => {
            console.log('上传成功显示===',data)
            let aNode = '<p><a id=' + data?.url + ' target="_self" name="'+data?.name+'">' + data?.name + '</a></p>';

            editor.txt.append(aNode);
            changeUploading(false);
            //调用customconfig里的onchange改变值
            editor.cmd.do(aNode, '<p>'+aNode+'</p>');
            // document.insertHTML(aNode)
          },
          onFail: err => {
            changeUploading(false);
            console.log(err);
          },
          // 上传进度，后期可添加上传进度条
          onProgress: percent => {
            console.log('filemenu上传进度',percent);
          },
        });
      };
    },
  }

  // 创建完之后立即实例化
  editor.fileMenu.init(editor, editorSelector)
}
