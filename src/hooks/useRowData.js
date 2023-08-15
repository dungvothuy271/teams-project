import { useEffect, useRef } from 'react';
import {
  getModuleList,
  getPhaseList,
  getMajorList,
  getGroupRole,
  getContentList,
  postWorkTimeList,
} from '../API/api';
import { getCreateAt } from '../utils';

const useRowData = () => {
  const projectOptionsMapRef = useRef({});
  const projectOptionsRef = useRef([]);
  const optionsMapRef = useRef({});
  const optiionsPromiseMapRef = useRef({});

  const getProjectList = async () => {
    if (projectOptionsRef.current.length) {
      return projectOptionsRef.current;
    }
    const res = await postWorkTimeList({ key: "" });
    const data = res.data;
    // 项目name和项目id对应关系
    data.forEach((op) => {
      projectOptionsMapRef.current[op.name] = op.project_taskid;
    });
    const options = data.map((item) => ({
      label: item.name,
      value: item.name,
    }));
    projectOptionsRef.current = options;

    return projectOptionsRef.current;
  };
  const getOptionsByTaskName = (name) => {
    if (optionsMapRef.current[name]) {
      return Promise.resolve(optionsMapRef.current[name]);
    }
    if (optiionsPromiseMapRef.current[name]) {
      return optiionsPromiseMapRef.current[name].then(() => {
        return optionsMapRef.current[name];
      });
    }
    const taskid = projectOptionsMapRef.current[name];

    const promise = Promise.all([
      getModuleList({
        taskid,
      }),
      getPhaseList({
        taskid,
      }),
      // getMajorList({
      //   taskid,
      // }),
      getGroupRole({
        taskid,
      }),
      // getContentList({
      //   taskid,
      // }),
    ])
      .then((resValues) => {
        const values = resValues.map((resVlaue) => resVlaue.data);
        if (!optionsMapRef.current[name]) {
          optionsMapRef.current[name] = {};
        }
        const itemOptions = optionsMapRef.current[name];
        itemOptions['moduleOptions'] = values[0].map((item) => ({
          label: item.tag,
          value: item.tag,
        }));
        itemOptions['phaseOptions'] = values[1].project_phase_name_arr.map((item) => ({
          label: item,
          value: item,
        }));
        itemOptions['categoryOptions'] = values[1].project_major_name_arr.map((item) => ({
          label: item,
          value: item,
        }));
        itemOptions['roleOptions'] = values[2].map((item) => ({
          label: item.role_name,
          value: item.role_name,
        }));
        // itemOptions['titleOptions'] = values[4].map((item) => ({
        //   label: item.content,
        //   value: item.content,
        // }));
      })
      .then(() => {
        return optionsMapRef.current[name];
      });
    optiionsPromiseMapRef.current[name] = promise;
    return promise;
  };
  const getTaskIdByName = (name) => {
    return projectOptionsMapRef.current[name];
  };
  const addNewRow = (todayOrYesterday) => {
    const projectname = projectOptionsRef.current[0].label;
    const { moduleOptions, phaseOptions, categoryOptions, roleOptions } =
      optionsMapRef.current[projectname];
    const module = moduleOptions[0]?.label;
    const node_phase = phaseOptions[0]?.label;
    const node_category = categoryOptions[0]?.label;
    const projectrole = roleOptions[0]?.label;
    return {
      log_category: '成果',
      projectname: projectname,
      module,
      node_phase,
      node_category,
      projectrole,
      // title,
      create_at: getCreateAt(todayOrYesterday),
    };
  };
  const getDefaultRowData = async (todayOrYesterday, pname) => {
    let p = Promise.resolve();
    if (projectOptionsRef.current.length === 0) {
      p = getProjectList();
    }
    await p;
    const projectname = pname || projectOptionsRef.current[0].label;
    const { moduleOptions, phaseOptions, categoryOptions, roleOptions } =
      await getOptionsByTaskName(projectname);

    const module = moduleOptions[0]?.label;
    const node_phase = phaseOptions[0]?.label;
    const major_name = categoryOptions[0]?.label;
    const projectrole = roleOptions[0]?.label;
    // const title = titleOptions[0]?.label;
    const create_at = getCreateAt(todayOrYesterday);
    return {
      log_category: '成果',
      projectname: projectname,
      module,
      node_phase,
      major_name,
      projectrole,
      title: '',
      create_at,
      innernumber: 0,
      // if_same: 0,
    };
  };

  const getTitleOptions = (data) => {
    let _data = data
      .map((item) => {
        return item.title;
      })
      .filter(Boolean);
    _data = Array.from(new Set(_data));
    _data = _data.map((item) => ({
      label: item,
      value: item,
    }));

    return _data;
  };
  // const getProjectOptions = () => {
  //   return getProjectList();
  // };
  useEffect(() => {
    // getProjectList();
  }, []);

  return {
    // projectOptions: projectOptionsRef.current,
    getProjectOptions: getProjectList,
    getOptionsByTaskName,
    getDefaultRowData,
    // getTitleOptions,
    addNewRow,
    getTaskIdByName,
  };
};

export default useRowData;
