import { Select, Space, Spin, type SelectProps } from 'antd';
import { debounce } from 'lodash';
import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { getUserList } from 'src/services/project/common';

type OptionType = API.getUserListModel & { avatar?: string; user_id?: number; user_name?: string; nick?: string };

const UserSelect = ({
  value,
  onChange,
  initialOptions,
  onOptionsChange,
  props,
}: {
  value?: string | string[] | number | number[];
  onChange?: (value: string | string[] | number | number[]) => void;
  initialOptions?: OptionType[];
  onOptionsChange?: (options?: API.getUserListModel[]) => void;
  props?: SelectProps;
}) => {
  const [options, setOptions] = useState<OptionType[]>([]);
  const [fetching, setFetching] = useState<boolean>();
  const fetchRef = useRef(0);

  useEffect(() => {
    // console.log(initialOptions);
    if (!fetchRef.current && !!initialOptions?.length) {
      setOptions(initialOptions);
    }
  }, [initialOptions]);

  const onSearch = useMemo(() => {
    const getOptions = async (key: string) => {
      // console.log(key);
      fetchRef.current += 1;
      const fetchId = fetchRef.current;
      if (!key || key === ' ') return;
      setOptions([]);
      setFetching(true);
      try {
        const res = await getUserList({ key, num: 10000, page: 1 });
        // 虽然我觉得没啥用
        if (fetchId !== fetchRef.current) {
          return;
        }
        setOptions(res.data.res || []);
        onOptionsChange(res.data.res || []);
      } catch {}
      setFetching(false);
    };
    return debounce(getOptions, 800);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <Select
      showSearch={true}
      onSearch={onSearch}
      mode="multiple"
      notFoundContent={fetching ? <Spin size="small" /> : null}
      filterOption={false}
      allowClear={true}
      value={value}
      onChange={onChange}
      style={{ width: '100%' }}
      {...props}
    >
      {options.map(({ id, user_id, realName, user_name, avatar, nick }) => (
        <Select.Option key={id || user_id} value={id || user_id}>
          <Space align="center">
            <img
              alt=""
              style={{
                width: '20px',
                height: '20px',
                display: 'block',
                marginTop: '2px',
                borderRadius: '4px',
              }}
              src={`${process.env.REACT_APP_FILEPATH}${avatar}`}
            ></img>
            <span style={{ display: 'block' }}>{nick || realName || user_name}</span>
          </Space>
        </Select.Option>
      ))}
    </Select>
  );
};

export default memo(UserSelect) as typeof UserSelect;
