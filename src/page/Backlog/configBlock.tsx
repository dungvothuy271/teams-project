import React, { useEffect, useState, useRef } from 'react';
import { parse } from 'qs';
import styles from './contextShade.less';
import { Edit, CloseSmall, Plus, CheckSmall } from '@icon-park/react';
import { Collapse, Modal, Input, Popover, message, Popconfirm } from 'antd';
import {
  getTag,
  addBlockTag,
  deleteBlockTag,
  getStatusList,
  addStatusList,
  deleteStatusList,
  updateStatusList,
  updateTagList,
} from '../../services/project/block';
import publicStyle from '@/utils/utils.less';
import { useLocation } from 'react-router-dom';
import classNames from 'classnames';

const { Panel } = Collapse;

interface ConfigBlockProps {
  itemTaskRecord: { [key: string]: any };
}

const colorBlockList = [
  '#E54D42',
  '#E58142',
  '#FDBB31',
  '#57B372',
  '#429EE5',
  '#A042E5',
  '#9199AA',
];

// FIXME 这里是少的，下次还是尽量把提交参数定义在一起

const ConfigBlock: React.FC<ConfigBlockProps> = (props) => {
  const location = useLocation();
  const query: any = parse(location.search, { ignoreQueryPrefix: true }) || {};

  const boardid = query?.boardid ? Number(query?.boardid) : null;
  const [modalVariable, setModalVariable] = useState('');
  const [modalName, setModalName] = useState('');
  const [chooseColor, setChooseColor] = useState('#E54D42');
  const [hintText, setHintText] = useState('');
  const [blockTagList, setBlockTagList] = useState<any[]>([]);
  const [statusList, setStatusList] = useState<any[]>([]);
  const [activeInput, setActiveInput] = useState<{ type: string; key: number | string }>({
    type: '',
    key: -1,
  });
  const [showInputText, setShowInputText] = useState<string>('');
  const inputRefElement = useRef<any>(null!);
  const { itemTaskRecord } = props;

  useEffect(() => {
    console.log('updateTagListupdateTagListupdateTagList');
    fetchTag();
    fetchStatus();
  }, []);

  useEffect(() => {
    if (!modalVariable) {
      setModalName('');
    }
  }, [modalVariable]);

  useEffect(() => {
    if (inputRefElement && inputRefElement.current) {
      inputRefElement.current.focus();
    }
  }, [activeInput]);

  const fetchTag = () => {
    boardid &&
      getTag({
        id: boardid,
      }).then((res) => {
        if (res.code === 0) {
          setBlockTagList(res.data);
        }
      });
  };

  const fetchStatus = () => {
    boardid &&
      getStatusList({
        id: boardid,
      }).then((res) => {
        if (res.code === 0) {
          setStatusList(res.data);
        }
      });
  };

  return (
    <div className={`${styles.configBlockWarpper} ${styles.commonWrapper}`}>
      <Collapse defaultActiveKey={['1']}>
        <Panel header="待办配置" key="1">
          <div className={styles.configMoudle}>
            <span className={styles.configMoudleTitle}>模块配置</span>
            <div className={styles.configMoudleTags}>
              {blockTagList.map((item, index) => (
                <div className={publicStyle.tagSingleConfig} key={index}>
                  <span
                    className={publicStyle.tagSingleConfigColor}
                    style={{ backgroundColor: item.color }}
                  ></span>
                  {activeInput.type === 'block' && activeInput.key === item.id ? (
                    <Input
                      ref={inputRefElement}
                      defaultValue={item.value}
                      style={{ width: 60 }}
                      onChange={(e) => {
                        setShowInputText(e.target.value);
                      }}
                      value={showInputText}
                      onBlur={() => {
                        if (!showInputText) {
                          message.error('请输入待办标题!');
                          return;
                        }
                        if (showInputText === item.value) {
                          return;
                        }
                        updateTagList({ id: item.id, tag: showInputText }).then((res) => {
                          if (res.code === 0) {
                            blockTagList[index].tag = showInputText;
                            setBlockTagList(blockTagList.concat([]));
                            setActiveInput({
                              type: '',
                              key: -1,
                            });
                          }
                        });
                      }}
                    />
                  ) : (
                    <Popover placement="top" content={item.tag} trigger="hover">
                      <span className={publicStyle.tagSingleConfigName}>{item.tag}</span>
                    </Popover>
                  )}
                  <Edit
                    theme="outline"
                    className={publicStyle.tagSingleConfigIcon}
                    onClick={() => {
                      setActiveInput({
                        type: 'block',
                        key: item.id,
                      });
                      setShowInputText(item.tag);
                    }}
                  />
                  <Popconfirm
                    title="确认删除?"
                    okText="确定"
                    cancelText="取消"
                    onConfirm={() => {
                      deleteBlockTag({ id: item.id }).then((res) => {
                        if (res.code === 0) {
                          blockTagList.splice(index, 1);
                          setBlockTagList(blockTagList.concat([]));
                        }
                      });
                    }}
                    onCancel={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  >
                    <CloseSmall theme="outline" className={publicStyle.tagSingleConfigIcon} />
                  </Popconfirm>
                </div>
              ))}
              <div className={publicStyle.publicAddtion}>
                <Plus
                  theme="outline"
                  className={publicStyle.parkIcon}
                  onClick={() => setModalVariable('block')}
                />
              </div>
            </div>
          </div>
          <div className={styles.configMoudle}>
            <span className={styles.configMoudleTitle}>状态配置</span>
            <div className={styles.configMoudleTags}>
              {statusList.map((item, index) => (
                <div className={publicStyle.tagSingleConfig} key={index}>
                  {activeInput.type === 'status' && activeInput.key === item.value ? (
                    <Input
                      ref={inputRefElement}
                      defaultValue={item.value}
                      onChange={(e) => {
                        setShowInputText(e.target.value);
                      }}
                      value={showInputText}
                      onBlur={() => {
                        if (!showInputText) {
                          message.error('请输入状态名!');
                          return;
                        }
                        if (showInputText === item.value) {
                          return;
                        }
                        updateStatusList({ id: item.id, title: showInputText }).then((res) => {
                          if (res.code === 0) {
                            statusList[index].label = showInputText;
                            statusList[index].value = showInputText;
                            setStatusList(statusList.concat([]));
                            setActiveInput({
                              type: '',
                              key: -1,
                            });
                          }
                        });
                      }}
                    />
                  ) : (
                    <Popover placement="top" content={item.label} trigger="hover">
                      <span className={publicStyle.tagSingleConfigName}>{item.label}</span>
                    </Popover>
                  )}
                  <Edit
                    theme="outline"
                    className={publicStyle.tagSingleConfigIcon}
                    onClick={() => {
                      setActiveInput({
                        type: 'status',
                        key: item.value,
                      });
                      setShowInputText(item.value);
                    }}
                  />
                  <Popconfirm
                    title="确认删除?"
                    okText="确定"
                    cancelText="取消"
                    onConfirm={() => {
                      deleteStatusList({ id: item.id }).then((res) => {
                        if (res.code === 0) {
                          statusList.splice(index, 1);
                          setStatusList(statusList.concat([]));
                        }
                      });
                    }}
                    onCancel={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  >
                    <CloseSmall theme="outline" className={publicStyle.tagSingleConfigIcon} />
                  </Popconfirm>
                </div>
              ))}
              <div className={publicStyle.publicAddtion}>
                <Plus
                  theme="outline"
                  className={publicStyle.parkIcon}
                  onClick={() => setModalVariable('status')}
                />
              </div>
            </div>
          </div>
        </Panel>
      </Collapse>
      <Modal
        title={modalVariable === 'status' ? '新建状态' : '新建模块'}
        width={300}
        open={!!modalVariable}
        onOk={() => {
          if (!modalName) {
            setHintText('请输入名称!');
            return;
          }
          if (modalVariable === 'block' && !chooseColor) {
            message.error('请选择颜色');
            return;
          }
          if (modalVariable === 'block') {
            addBlockTag({ boardid, tag: modalName, color: chooseColor })
              .then((res) => {
                if (res.code === 0) {
                  message.info('添加成功');
                  fetchTag();
                  setModalVariable('');
                } else if (res.code !== 10001) {
                  message.error(res.msg);
                }
              })
              .catch(() => {
                message.error('请求错误');
              });
          } else {
            addStatusList({ boardid, title: modalName, sequence: 1 })
              .then((res) => {
                if (res.code === 0) {
                  message.info('添加成功');
                  fetchStatus();
                  setModalVariable('');
                } else if (res.code !== 10001) {
                  message.error(res.msg);
                }
              })
              .catch(() => {
                message.error('请求错误');
              });
          }
        }}
        onCancel={() => setModalVariable('')}
      >
        <div className={publicStyle.fromItem}>
          <span className={publicStyle.fromItemLabel}>
            {modalVariable === 'status' ? '状态' : '模块'}名称
          </span>
          <Input
            value={modalName}
            placeholder="请输入名称"
            onChange={(e) => setModalName(e.target.value)}
          />
          {hintText && <span className={publicStyle.fromItemHint}>{hintText}</span>}
        </div>
        {modalVariable === 'block' && (
          <div className={publicStyle.fromItem}>
            <span className={publicStyle.fromItemLabel}>模块颜色</span>
            <div className={styles.fromItemColorBlock}>
              {colorBlockList.map((item, index) => (
                <span
                  onClick={() => {
                    setChooseColor(item);
                  }}
                  className={classNames({
                    [styles.fromItemColorSingleBlock]: true,
                    [styles.fromItemColorChoose]: chooseColor === item,
                  })}
                  key={index}
                  style={{ backgroundColor: item }}
                >
                  {chooseColor && chooseColor === item && (
                    <CheckSmall
                      theme="outline"
                      fill="#fff"
                      className={publicStyle.tagSingleConfigIcon}
                    />
                  )}
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ConfigBlock;
