export const TYPE_OPTIONS = [
  { label: '全部', value: '全部' },
  { label: '已完成', value: '已完成' },
  { label: '已暂停', value: '已暂停' },
  { label: '已停止', value: '已停止' },
  { label: '已取消', value: '已取消' },
];

export const STATUS_OPTIONS_1 = [
  { label: '全部', value: '全部' },
  { label: '准备中', value: '准备中' },
  { label: '进行中', value: '进行中' },
  { label: '待审核', value: '待审核' },
];

export const STATUS_OPTIONS_2 = [
  { label: '全部', value: '全部' },
  { label: '已完成', value: '已完成' },
  { label: '已暂停', value: '已暂停' },
  { label: '已停止', value: '已停止' },
  { label: '已取消', value: '已取消' },
];

export const STATUS_MAP = {
  草稿: { color: '#C89818', bgColor: '#FEF8E8' },
  准备中: { color: '#C89818', bgColor: '#FEF8E8' },
  进行中: { color: '#3491FA', bgColor: '#E1EFFE' },
  正常完成: { color: '#00B955', bgColor: '#E6F8EE' },
  已完成: { color: '#00B955', bgColor: '#E6F8EE' },
  已终止: { color: '#595959', bgColor: '#E5E5E5' },
};
