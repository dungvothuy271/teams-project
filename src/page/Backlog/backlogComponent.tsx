import React, { useEffect, useState, useRef, useMemo, useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { Modal, Input, Tag, Button, DatePicker, Form, Select, message, Space, Divider, InputNumber, Typography, Avatar, Dropdown, Popover, Menu,  } from 'antd'
import { Dispatch } from 'redux';
import moment from 'moment';
// import { beforeUpload } from '../../../utils/utils'
import { debounce, uniqWith } from 'lodash'
import { Calendar, BlockThree, ChartRing, CloseSmall, Fire, Page,
  Help, More, People, Peoples, Stopwatch, Layers } from '@icon-park/react'
import {
  memberList,
  allMember,
} from '../../services/project/block';
// import { taskUpdate, taskAdd, upload, addMessageTeam } from '../../../services/project';
import { getTag, groupRegionListProject, addBacklog, updateCardInfo, setChangeProject,
  addUser, deleteUser, addTagList, deleteTagList, deleteCreator, addCreator} from '../../services/project/block'
import BacklogFormStatus from './formWidgets/formStatus';
import statusSvg from './formWidgets/statusSvg'
import BacklogTagFormTags from './formWidgets/formTags';
import BacklogPriority from './formWidgets/formPriority';
import BacklogType from './formWidgets/formType';
import BacklogProject from './formWidgets/formProject';
import projectSvg from './formWidgets/projectSvg'
import BacklogEditor from './formWidgets/formEditor';
import styles from './contextShade.less'
import Icon from '@ant-design/icons';
import {CopyrightOutlined} from "@ant-design/icons";

const { Option } = Select

interface BacklogComponentProps {
  defaultBoardid?: number,
  queryData?: {
    boardid: number,
    name: string
  },
  groupId?: number,
  projectTaskid?: number,
  regionid?: number,
  editingItem?: { [key: string]: any },
  filterFetchObj?: { [key: string]: any },
  backlogList?: any[],
  statusMapList?: any[],
  blockType?: string,
  showContent: boolean,
  closeDrawer?: any,
  refreshHook?: (savePage?: boolean) => void,
  refreshTag?: (boardidPram?: number) => Promise<any>,
  closeFunc?: () => void,
  onDeleteCard?: (any) => void,
}

let currentMember = []
let currentTags = []
let currentGroupId = null


const BacklogComponent: React.FC<BacklogComponentProps> = (props) => {
  const {
    defaultBoardid, editingItem, showContent,
    statusMapList, closeDrawer, refreshHook,queryData,
    // refreshTag 实际在父组件是 fetchStatusList, 怕有影响不改名字了, 注意别被误导
    projectTaskid, regionid, blockType, refreshTag,
    // filterFetchObj, backlogList
    closeFunc,
    onDeleteCard,
  } = props
  // const [waitDynamic, setWaitDynamic] = useState(false)
  const dispatch: Dispatch<any> = useDispatch();
  const [parentOrganList, setParentOrganList] = useState<any[]>([])
  const [buttonLoading, setButtonLoading] = useState<boolean>(false)
  const [memberListArr, setMemberListArr] = useState<any[]>([])
  const [memberStatus, setMemberStatus] = useState<any[]>([])
  const [tagList, setTagList] = useState<any[]>([])
  const [currentRegion, setCurrentRegion] = useState<any>(null)
  const [form] = Form.useForm();

  // 当前可选的发起人列表
  const [creatorList, setCreatorList] = useState<any[]>([])
  const loginUser = useGetLoginUser()

  // const UserhandleChange = (info) => {
  //   if (info.file.status === 'uploading') {
  //     setLoading(true)
  //     return;
  //   }
  //   if (info.file.status === 'done') {
  //     upload({file: info.file.originFileObj}, 'api/chat/group/image/upload').then(res => {
  //       // console.log(res, 'upload result')
  //       if (res.avatar) {
  //         setImageUrl(res.avatar)
  //         setLoading(false)
  //       } else {
  //         setLoading(false)
  //         message.error('上传头像失败')
  //       }
  //     })
  //   }
  // }

  useEffect(() => {
    if (editingItem || currentRegion) {
      fetchUserList({})
      fetchCreatorList({})
    }
  }, [editingItem, currentRegion])

  useEffect(() => {
    currentGroupId = null
    // const allField = form.getFieldsValue()
    // console.log(allField, 'allFieldallFieldallField', blockType)
    // allField.backlogType = blockType
    if (editingItem) {
      form.setFieldsValue({
        backlogType: editingItem.type
      })
    } else {
      const newStatusBlock = statusMapList.findIndex((item) => item.value === '新建')
      newStatusBlock !== -1 && form.setFieldsValue({
        status: '新建'
      })
      form.setFieldsValue({
        backlogType: blockType,
        priority: 3,
        description: '',
        creator: loginUser?.id || loginUser?.uid,
        workingDays: 0,
      })
    }

    setMemberStatus([])
  }, [blockType, showContent, editingItem])

  useEffect(() => {
    getGroupRegionListProject()
  }, [defaultBoardid])

  useEffect(() => {
    // const allField = form.getFieldsValue()
    // console.log(allField, 'allFieldallFieldallField')
    // allField.project = defaultBoardid
    form.setFieldsValue({
      project: defaultBoardid
    })
  }, [defaultBoardid, showContent])

  const backUserArray = (userArr) => {
    let backArray: number[] = []
    userArr?.map((item) => {
      backArray.push(item.userid)
    })

    return backArray
  }

  useEffect(() => {
    console.log('newStatusBlock')
    if (editingItem) {
      let editTags: number[] = []
      editingItem.tags && editingItem.tags.map((item) => {
        editTags.push(item.id)
      })
      const allField = form.getFieldsValue()
      console.log(allField, 'allFieldallFieldallField')
      // todo 接口还没有 from_users_info 字段, 先用 owner_user_name fallback
      const fromUser = editingItem?.from_users_info?.length > 0 ? editingItem?.from_users_info[0].userid : editingItem.owner_user_name
      form.setFieldsValue({
        ...allField,
        creator: fromUser,
        workingDays: editingItem.effort,
        description: editingItem.description,
        endedAt: editingItem?.endedAt && moment(editingItem.endedAt , 'YYYY-MM-DD HH:mm'),
        backlog: editingItem.title,
        project: editingItem.boardid,
        tags: editTags,
        status: editingItem.statusName,
        priority: editingItem.priority,
        member: backUserArray(editingItem.accept_users_info),
        // 先写死到时候后端修改默认值
        // dataPicker: editingItem.endedAt && editingItem.endedAt != '0001-01-01T00:00:00Z' && moment(editingItem.endedAt, 'YYYY-MM-DD HH:mm')
      })

      currentTags = editTags
      currentMember = backUserArray(editingItem.accept_users_info)
      // seteditorContent(editingItem.description)

      // if (editorRef?.current && editorRef.current.editor && editorRef.current.editor) {
      //   editorRef.current.editor.txt.html(editingItem.description)
      // }
    }
  }, [editingItem])

  useEffect(() => {
    defaultBoardid && fetchTags(defaultBoardid)
  }, [defaultBoardid])

  const fetchTags = (boardid) => {
    return getTag({ id: boardid }).then((res) => {
      console.log(res, 'getTaggetTaggetTaggetTag')
      if (res.code === 0 && res.data) {
        setTagList(res.data)
        return res.data
      }
    })
  }
  const getGroupRegionListProject = (params?: { [key: string]: any }) => {
    groupRegionListProject({
      page: 1,
      num: 20,
      // project_taskid: projectTaskid,
      regionid,
      ...params
    }).then((res) => {
      if (res.code === 0) {
        // 如果20条中没有url中的项目则手动添加
        const projectList = [...res.data.res];
        const urlProjectIndex = res.data.res.findIndex((item) => item.boardid === defaultBoardid);
        if(urlProjectIndex === -1){
          projectList.push(queryData)
        }
        setParentOrganList(projectList)
        if (defaultBoardid) {
          const targetProject = projectList.find((item) => item.boardid === defaultBoardid)
          setCurrentRegion(targetProject)
        }
      }
    })
  }

  // const uploadButton = (
  //   <div>
  //     {loading ? <LoadingOutlined /> : <PlusOutlined />}
  //     <div style={{ marginTop: 8 }}>Upload</div>
  //   </div>
  // );
  // 可选的执行人列表
  const fetchUserList = (params) => {
    console.log(editingItem, currentRegion, 'currentRegioncurrentRegioncurrentRegion')
    // if (editingItem) {
      const userParams = editingItem ? {
        group_id: currentGroupId ||editingItem.group_id,
        // user_ids: backUserArray(editingItem.accept_users_info)
      } : {
        group_id: currentGroupId || currentRegion?.group_id,
      }
      if (typeof userParams.group_id !== 'number' ) {
        return;
      }
      memberList({ page: 1, num: 100, ...userParams, ...params, }).then((res) => {
        if (res.code === 0) {
          !memberListArr.length && setMemberStatus(res.data)
          let finalMember = res.data
          if (!params?.key && editingItem?.accept_users_info?.length > 0) {
            finalMember = [
              ...finalMember,
              ...(editingItem.accept_users_info.map((item) => ({ ...item, real_name: item.name || item.userid, uid: item.userid }))),
            ]
            finalMember = uniqWith(finalMember, (a: any, b: any) => a.uid === b.uid)
          }
          setMemberListArr(finalMember)
        }
      })
    // }
    // } else {
    //   getUserList(params).then((res) => {
    //     if (res.code === 0) {
    //       setMemberListArr(res.data.res)
    //     }
    //   })
    // }
  }

  // 可选的创建人列表
  const fetchCreatorList = (params) => {
    const finalParams =  {
      page:1,
      num: 30,
      group_id: currentGroupId || editingItem?.group_id || currentRegion?.group_id,
      ...params,
    }
    console.log('fetchCreatorList',finalParams)
    allMember(finalParams).then((res) => {
      if (res.code === 0) {
        let finalMember = res.data.res
        if (!finalParams?.key && !editingItem) finalMember.unshift(loginUser)
        if (!finalParams?.key && editingItem?.from_users_info?.length > 0) {
          finalMember = [
            ...finalMember,
            ...(editingItem.from_users_info.map((item) => ({ ...item, name: item.name || item.userid, id: item.userid }))),
          ]
          finalMember = uniqWith(finalMember, (a: any, b: any) => a.id === b.id)
        }
        setCreatorList(finalMember)
      }
    })
  }


  const addProjectFetch = async () => {
    const values = await form.validateFields()
    console.log('currentObjectcurrentObjectcurrentObject', values)
    try {
      const values = await form.validateFields()
      const currentObject = parentOrganList && parentOrganList.find(element => element.boardid === values.project)
      console.log(currentObject, 'currentObjectcurrentObjectcurrentObject', values)
      const params = {
        title: values.backlog,
        boardid: values.project,
        tagids: values.tags,
        statusName: values.status,
        priority: values.priority,
        newuserids: values.member,
        startedAt: moment().format('YYYY-MM-DD HH:mm'),
        endedAt: values?.endedAt?.format("YYYY-MM-DD") || null,
        group_id: currentObject?currentObject.group_id:props.groupId,
        taskid: currentObject?.project_taskid,
        type: values.backlogType || blockType,
        description: values.description || null,
        fromuserids: values.creator && [values.creator] || [],
        effort: values.workingDays,
      }
      console.log(values, 'valuesvaluesvaluesvalues')
      setButtonLoading(true)
      console.log('新建待办上传===', params)
      addBacklog(params).then((res) => {
        setButtonLoading(false)
        if (res.code === 0) {
          message.success('任务创建成功')
          dispatch({
            type: 'mainDataFlow/saveAllState',
            payload: {
              globalAddtion: 'backlog'
            }
          })
          form.resetFields()
          setCurrentRegion(null)
          closeDrawer && closeDrawer(false)
          refreshHook && refreshHook()
        } else if (res.code !== 10001) {
          message.error(res.msg)
        }
      })
    } catch (errorInfo) {
      setButtonLoading(false)
      console.log('Failed:', errorInfo);
      message.info('添加失败')
    }
  }

  const searchDataDebounce = debounce((value) => {
    fetchUserList(currentGroupId ? { ...value, group_id: currentGroupId } : { ...value })
  }, 200)

  const searchCreatorUserDebounce = debounce((value) => {
    fetchCreatorList(currentGroupId ? { ...value, group_id: currentGroupId } : { ...value })
  }, 200)

  const searchProjectDebounce = debounce((value) => {
    getGroupRegionListProject(value)
  }, 1000)

  const updateRefreshFun = (jsonData, callBack) => {
    const params = {
      boardid: editingItem.boardid,
      taskid: editingItem.taskid,
      id: editingItem.id,
      ...jsonData,
    }
    const resData = updateCardInfo(params)
    return resData.then((res) => {
      console.log(res, 'truetruetrue')
      if (res.code === 0) {
        refreshHook && refreshHook(true)
        callBack && callBack()
        message.info('更新成功!')
      } else {
        message.error('更新失败!')
      }
      return res
    }).catch((err) => {
      console.log(err, 'truetruetrue')
      message.error('更新失败!')
    })
  }

  const handleProjectChange = (value, option) => {
    console.log(value, 'getTaggetTaggetTaggetTag', option)
    const parentOrganListFilter = parentOrganList.filter((item) => item.boardid === value)
    currentGroupId = parentOrganListFilter.length && parentOrganListFilter[0]?.group_id
    const currentObject = parentOrganList.find((item) => item.boardid === value)
    currentObject && setCurrentRegion(currentObject)
    fetchTags(value).then((res) => {
      const tagField = form.getFieldValue('tags')
      console.log(res, tagField, 'tagstagstags')
      const setTags = []
      if (Array.isArray(res) && Array.isArray(tagField)) {
        tagField.map((item) => {
          const includeField = res.findIndex((element) => element.id === item)
          includeField !== -1 && setTags.push(item)
        })
      }
      form.setFieldsValue({
        tags: setTags
      })
    })
    refreshTag(value).then((res) => {
      if (res.code === 0 && res.data && Array.isArray(res.data)) {
        const statusField = form.getFieldValue('status')
        const includeField = res.data.findIndex((item) => item.value === statusField)
        console.log(res, form.getFieldValue('status'), 'tagstagstags', includeField)
        if (includeField !== -1) {
          form.setFieldsValue({
            status: statusField
          })
        } else {
          form.setFieldsValue({
            status: null
          })
        }
      }
    })

    if (editingItem && value !== editingItem.boardid) {
      // updateRefreshFun(
      //   { boardid: value, taskid: editingItem.taskid, id: editingItem.id, },
      //   () => {
      //     editingItem.boardid = value
      //     refreshHook && refreshHook(true)
      //   }
      // )
      setChangeProject({
        cardId: editingItem.id,
        projectId: Number((option as any).key)
      }).then((res) => {
        if (res.code === 0 && res.data) {
          message.info('修改成功!')
          res.data.accept_users_info && setMemberStatus(res.data.accept_users_info)
          const filterArr = res.data.accept_users_info ? res.data.accept_users_info.filter((item) => item.isOut === 1) : []
          if (filterArr && filterArr.length > 0) {
            Modal.warning({
              title: '存在未加入目标项目的指派人',
              content: <div>
                {filterArr.map((item, key) => (
                  <span key={key}>{item.name}、</span>
                ))}
                未加入项目{(option as any).children}。建议您手动配置项目成员, 以获得最佳使用体验。
              </div>,
            });
          }
          refreshHook && refreshHook(true)
        } else {
          message.error('修改失败!')
        }
      }).catch((err) => {
        message.error('请求失败!')
      })
    }
  }

  const handleCardTagAction = async (type: 'add' | 'delete', tagId: number) => {
    if(!editingItem) return;
    let res = null
    switch (type) {
      case 'add':
        res = await addTagList({ id: editingItem.id, tagid: tagId }).catch(console.error)
        break;
      case 'delete':
        res = await deleteTagList({ id: editingItem.id, tagid: tagId }).catch(console.error)
        break;

      default:
        console.error('no such type')
        break;
    }
    if (res?.code ===0) {
      message.success(`${type === 'add' ? '添加' : '删除'}成功`)
      refreshHook && refreshHook(true)
    } else {
      message.error(`${type === 'add' ? '添加' : '删除'}失败`)
      form.setFieldsValue({tags: editingItem.tags.map((item) => item.id)})
    }
  }

  const handleStatusOptionDelete = (res, params) => {
    // 如果删除的是当前状态，那么需要重置状态为第一个
    const currentAction = statusMapList.find((item) => item.id === params.id)
    const currentFormTags = form.getFieldValue('status')
    if (res.code === 0 ) {
      const nextStatus = statusMapList[0].value === currentAction.value?statusMapList[1].value:statusMapList[0].value;
      if (currentAction.value === currentFormTags) {
        form.setFieldsValue({status: nextStatus})
      }
      if (editingItem) {
        updateRefreshFun(
          {
            boardid: editingItem.boardid,
            taskid: editingItem.taskid,
            statusName: String(nextStatus),
            id: editingItem.id,
          },
          () => {
            editingItem.statusName = String(nextStatus)
            refreshHook && refreshHook(true)
          }
        )
      }
    }
  }

  const backlogWrapRef = useRef()
  return <div className={`${styles.backlogWrapper} ${styles.commonWrapper} targetElementForCenterEditor`} ref={backlogWrapRef} id='backlogWrap'>
    <Form form={form} layout='horizontal' colon={false} labelAlign='left' {...{ labelCol: { span: 3 } }}>
      <div className={styles.formHeader}>
        <Form.Item
          name="backlogType"
          rules={[{ required: true, message: '请选择类型!' }]}
        >
          <BacklogType
            // defaultValue={editingItem ? editingItem.type : blockType}
            disabled={editingItem ? true : false}
            onChange={(value) => {
              console.log('radio checked', value)
              if (editingItem) {
                updateRefreshFun(
                  { boardid: editingItem.boardid, type: value, taskid: editingItem.taskid, id: editingItem.id },
                  () => {
                    editingItem.type = value
                    refreshHook && refreshHook(true)
                  }
                )
              }
            }}
          />
        </Form.Item>

        <Form.Item
          name="project"
          className={styles.projectSelect}
          rules={[{ required: true, message: '请选择所属项目!' }]}
        >
          <BacklogProject
            prefix={<Icon component={projectSvg}/>}
            hideLabel={true}
            options={parentOrganList}
            onChange={handleProjectChange}
            onSearch={(value) => {
              searchProjectDebounce({
                key: value
              })
            }}
          />
        </Form.Item>

        <Form.Item
          name="status"
          rules={[{ required: true, message: '请选择状态!' }]}
        >
          <BacklogFormStatus
            boardid={form.getFieldValue('project')}
            // prefix={<ChartRing theme="outline" size="16" fill="rgba(16, 16, 16, 0.4)"  />}
            prefix={<Icon component={statusSvg}/>}
            options={statusMapList}
            onOptionEdited={() => {
              refreshTag && refreshTag(form.getFieldValue('project'))
            }}
            onDeleteOption={handleStatusOptionDelete}
            onChange={(value) => {
              if (editingItem) {
                updateRefreshFun(
                  {
                    boardid: editingItem.boardid,
                    taskid: editingItem.taskid,
                    statusName: String(value),
                    id: editingItem.id,
                  },
                  () => {
                    editingItem.statusName = String(value)
                    refreshHook && refreshHook(true)
                  }
                )
              }
            }}
          />
        </Form.Item>

        <Form.Item
          name="priority"
          rules={[{ required: true, message: '请选择优先级!' }]}
        >
          <BacklogPriority
            onChange={(value) => {
              if (editingItem) {
                updateRefreshFun(
                  {
                    boardid: editingItem.boardid,
                    taskid: editingItem.taskid,
                    id: editingItem.id,
                    priority: value,
                  },
                  () => {
                    editingItem.priority = value
                    refreshHook && refreshHook(true)
                  }
                )
              }
            }}
          />
        </Form.Item>

        {
          editingItem && (
            <Dropdown
              className={styles.moreBtn}
              trigger={['click']}
              overlay={(
                <Menu>
                  <Menu.Item onClick={() => { onDeleteCard(editingItem) }} >删除</Menu.Item>
                </Menu>
              )}>
              <More theme="outline" size="12" fill="#333"/>
            </Dropdown>
          )
        }

        <Divider type="vertical" style={{margin: '0', height: '100%', color: 'rgba(0, 0, 0, 0.15)' }} />
        <Button
          className={styles.closeBtn}
          type="text"
          shape='default'
          onClick={() => closeFunc && closeFunc()}
          icon={<CloseSmall theme="outline" size="24" fill="rgba(0, 0, 0, 0.5)" />}
        />
      </div>

      <div className={styles.formContent}>
        <Form.Item
          name="backlog"
          rules={[{ required: true, message: '请输入待办标题' }]}
        >
          <Input
            className={styles.backlogTitleInput}
            bordered={false}
            placeholder="输入待办标题（必填，8-20字）"
            onBlur={(e) => {
              console.log('请输入名称', e.target.value)
              if (editingItem && e.target.value !== editingItem.title) {
                updateRefreshFun(
                  { boardid: editingItem.boardid, title: e.target.value, taskid: editingItem.taskid, id: editingItem.id },
                  () => {
                    editingItem.title = e.target?.value
                    refreshHook && refreshHook(true)
                  }
                )
              }
            }}
            maxLength={35}
          />
        </Form.Item>

        <Form.Item name='description' >
          <BacklogEditor
            mode={editingItem ? 'drawer' : 'center'}
            // 只有有 editingItem 才传递 onConfirm 方法
            onConfirm={editingItem ? (html: any) => {
              if (editingItem && (html !== editingItem?.description)) {
                return updateRefreshFun(
                  {
                    boardid: editingItem.boardid,
                    taskid: editingItem.taskid,
                    id: editingItem.id,
                    description: html,
                  },
                  () => {
                    editingItem.description = html
                    refreshHook && refreshHook(true)
                  }
                )
              }
            } : null}
          />
        </Form.Item>

        <Divider  style={{margin: '16px 0'}} />

        <div className={styles.contentBottom}>
          <Form.Item
            name="project"
            rules={[{ required: true, message: '请选择所属项目!' }]}
            label={<FormContecntLabel
              text="所属项目"
              icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
          >
            <BacklogProject
              //  customLabel 用于当所属项目 field 在表单 body 区域时自定义 label
              customLabel={(item) => item.name}
              options={parentOrganList}
              onChange={handleProjectChange}
              onSearch={(value) => {
                searchProjectDebounce({
                  key: value
                })
              }}
            />
          </Form.Item>

          <Form.Item
            name="endedAt"
            label={<FormContecntLabel
              text="截止日期"
              icon={<Calendar theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />}
            />}
          >
            <DatePicker
              size='small'
              onChange={(data, dateString) => {
                if (editingItem && data) {
                  updateRefreshFun(
                    {
                      boardid: editingItem.boardid,
                      taskid: editingItem.taskid,
                      id: editingItem.id,
                      endedAt: data ? data?.format("YYYY-MM-DD") : null,
                    },
                    () => {
                      editingItem.endedAt = data.format('YYYY-MM-DD HH:mm:ss');
                      refreshHook && refreshHook(true)
                    }
                  )
                }
              }}
              clearIcon={false}
              inputReadOnly={true}
            />
          </Form.Item>

          {<Form.Item
              name="workingDays"
              label={<FormContecntLabel
                text="工时"
                icon={<Stopwatch theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
            >
              <InputNumber
                className={styles.workingDays}
                size="small"
                min={0}
                onBlur={(e) => {
                  console.log(e.target.value)
                  if (editingItem && e.target.value) {
                    updateRefreshFun(
                      {
                        boardid: editingItem.boardid,
                        taskid: editingItem.taskid,
                        id: editingItem.id,
                        effort: Number(e.target.value),
                      },
                      () => {
                        editingItem.effort = Number(e.target?.value)
                        refreshHook && refreshHook(true)
                      }
                    )
                  }
                }}
              />
            </Form.Item>
          }

          <Form.Item
            name="tags"
            label={<FormContecntLabel
              text="模块"
              icon={<Page theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
          >
            <BacklogTagFormTags
              boardid={currentRegion?.boardid || defaultBoardid}
              options={tagList}
              onOptionEdited={() => {
                fetchTags(form.getFieldValue('project'))
              }}
              onSelect={(tagId) => handleCardTagAction('add', tagId)}
              onDeselect={(tagId) => handleCardTagAction('delete', tagId)}
              onDeleteOption={(res, tagId) => {
                const currentTags = form.getFieldValue('tags')
                if (res.code === 0 && currentTags.includes(tagId)) {
                  handleCardTagAction('delete', tagId)
                  const newTags = currentTags.filter((item) => item !== tagId)
                  form.setFieldsValue({tags: newTags })
                }
              }}
            />
          </Form.Item>


          <Form.Item
            name="status"
            rules={[{ required: true, message: '请选择状态!' }]}
            label={<FormContecntLabel
              text="状态"
              // icon={<ChartRing theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />}
              icon={<CopyrightOutlined style={{fontSize: 16, color: "#6A6C6F"}} />}
            />}
          >
            <BacklogFormStatus
              boardid={form.getFieldValue('project')}
              options={statusMapList}
              onOptionEdited={() => {
                refreshTag && refreshTag(form.getFieldValue('project'))
              }}
              onDeleteOption={handleStatusOptionDelete}
              onChange={(value) => {
                if (editingItem) {
                  updateRefreshFun(
                    {
                      boardid: editingItem.boardid,
                      taskid: editingItem.taskid,
                      statusName: String(value),
                      id: editingItem.id,
                    },
                    () => {
                      editingItem.statusName = String(value)
                      refreshHook && refreshHook(true)
                    }
                  )
                }
              }}
            />
          </Form.Item>

          <Form.Item
            name="priority"
            label={<FormContecntLabel
              text="优先级"
              icon={<Fire theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
          >
            <BacklogPriority
              onChange={(value) => {
                if (editingItem) {
                  updateRefreshFun(
                    { priority: value },
                    () => {
                      editingItem.priority = value
                      refreshHook && refreshHook(true)
                    }
                  )
                }
              }}
            />
          </Form.Item>

          <Form.Item
            name="creator"
            rules={[{ required: true, message: '请选择发起人!' }]}
            label={<FormContecntLabel
              text="发起人"
              icon={<People theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
          >
            <Select
              showSearch
              className={styles.noLeft}
              defaultActiveFirstOption={false}
              showArrow={false}
              filterOption={false}
              notFoundContent={null}
              bordered={false}
              placeholder="搜索成员"
              onSearch={(value) => {
                searchCreatorUserDebounce({ key: value })
              }}
              onBlur={() => {
                searchCreatorUserDebounce({
                  key: ''
                })
              }}
              onChange={async (value) => {
                if (editingItem) {
                  // ?? 修改发起人, 调用添加接口, 调用删除接口, 不走updateCard接口
                  const data = { id: editingItem.id, newuserid: [value] }
                  Promise.all([deleteCreator(data), addCreator(data)]).then(resList => {
                    if (resList[0].code === 0 && resList[1].code === 0) {
                      refreshHook && refreshHook(true)
                    } else {
                      throw new Error("修改发起人失败");
                    }
                  }).catch(() => {
                    message.error('修改发起人失败')
                    // todo 接口还没有 from_users_info 字段, 先用 owner_user_name fallback
                    const fromUserId = editingItem?.from_users_info?.length > 0 ? editingItem?.from_users_info[0].userid : editingItem.owner_user_name
                    form.setFieldsValue({ creator: fromUserId })
                  })
                }
              }}
            >
              {
                creatorList.map((item: any) => (
                  <Select.Option value={item.id || item.uid} >
                    <Space size={4} align='baseline'>
                      {
                        item.avatar &&
                        <Avatar shape='square' src={process.env.REACT_APP_FILEPATH + item.avatar} size={18} />
                      }
                      {item.nick || item.name}
                    </Space>
                  </Select.Option>
                ))
              }
            </Select>
          </Form.Item>

          <Form.Item
            name="member"
            style={{
              marginRight: '-11px'
            }}
            label={<FormContecntLabel
              text="执行人"
              icon={<Peoples theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
              >
            <Select
              className={styles.executorLabel}
              mode="multiple"
              bordered={false}
              placeholder="搜索成员"
              optionFilterProp="children"
              // tagRender={tagRender}
              dropdownRender={(menu) => (
                <>
                  <div className={styles.executorTop}>
                    {`已选 ${form.getFieldValue('member')?.length || 0} 人`}
                  </div>
                  {menu}
                </>
              )}
              filterOption={false}
              onChange={(value: any, option) => {
                console.log(value, 'valuevaluevaluevalue', option)
                let fetch_accept_users = ''
                if (value.length) {
                  value.map((item, key) => {
                    // fetch_accept_users[key] = String(item)
                    if (key === 0) {
                      fetch_accept_users = fetch_accept_users + item
                    } else {
                      fetch_accept_users = fetch_accept_users + ',' + item
                    }
                  })
                }
                let accept_users_info = []
                option.map((item, dex) => {
                  accept_users_info.push({
                    userid: item.value,
                    name: item.children
                  })
                })
                if (editingItem) {
                  const deleteArr = []

                  currentMember.map((item) => {
                    const index = value.indexOf(item)
                    if (index === -1) {
                      deleteArr.push(item)
                    }
                  })
                  if (deleteArr.length) {
                    deleteUser({
                      id: editingItem.id,
                      newuserid: deleteArr
                    }).then((res) => {
                      console.log(res, 'truetruetrue')
                      if (res.code === 0) {
                        message.info('更新成功!')
                      } else {
                        message.error('内容未有变化，更新失败!')
                      }
                    }).catch((err) => {
                      message.error('内容未有变化，更新失败!')
                    })
                  } else {
                    addUser({
                      id: editingItem.id,
                      newuserid: value
                    }).then((res) => {
                      if (res.code === 0) {
                        message.info('更新成功!')
                      } else {
                        message.error('内容未有变化，更新失败!')
                      }
                    }).catch((err) => {
                      message.error('内容未有变化，更新失败!')
                    })
                  }

                  currentMember = value

                  editingItem.accept_users = fetch_accept_users
                  editingItem.accept_users_info = accept_users_info
                  refreshHook(true)
                }
              }}
              showSearch={true}
              onSearch={(value) => {
                searchDataDebounce({
                  key: value
                })
              }}
              onBlur={() => {
                searchDataDebounce({
                  key: ''
                })
              }}
            >
             {
                memberListArr && memberListArr.map((item) => (
                  <Option value={Number(item.uid || item.id)} key={item.id}>
                    <div className={styles.memberContent}>
                      {
                        item.avatar &&
                        <Avatar shape='square' src={process.env.REACT_APP_FILEPATH + item.avatar} size={16} />
                      }
                      {item.real_name}
                    </div>
                    </Option>
                ))
              }
            </Select>
          </Form.Item>
        </div>
      </div>
    </Form>

    {
      showContent && !editingItem &&
      <div className={styles.formFooter}>
        <Button loading={buttonLoading} disabled={buttonLoading} type="primary" onClick={addProjectFetch} style={{ marginRight: 10 }}>创建任务</Button>
        <Button className={styles.cancelBtn} onClick={() => closeFunc && closeFunc()}>取消创建</Button>
      </div>
    }
  </div>
}

export default BacklogComponent

function FormContecntLabel ({icon, text, className = ''}) {
  return (
    <div className={`${styles.formContecntLabel} ${className}`}>
      {icon}
      <span className={styles.text}>{text}</span>
    </div>
  )
}


const useGetLoginUser = () => {
  return useMemo(() => {
    const loginUserString = localStorage.getItem('token')
    if (loginUserString) {
      return JSON.parse(loginUserString)
    } else {
      return {}
    }
  }, [])
}
