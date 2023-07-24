// eslint-disable-next-line no-restricted-globals
const worker: Worker = self as any;
// console.log('worker');

worker.onmessage = ({ data = [] }: { data: API.ProjectListModel[] }) => {
  // console.log({ data });
  worker.postMessage([
    ['项目名称', '项目类别', '项目子类', '主办部门', '项目阶段'],
    ...(data?.map?.(
      ({
        name,
        type_name,
        child_project_type_list = [],
        main_depart_name,
        project_phase_type_list = [],
      }) => [
        name,
        type_name,
        child_project_type_list?.map?.((item) => item.name)?.join(',') || '',
        main_depart_name,
        project_phase_type_list?.join?.(',') || '',
      ],
    ) || []),
  ]);
};

export default null as any;
