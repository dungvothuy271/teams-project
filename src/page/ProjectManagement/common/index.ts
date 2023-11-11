import { useContext } from 'react';
import { postViewAddOrUpdate, postViewDelete } from 'src/services/procureRec';
import { HeaderContext } from '../context';
import { IAjaxJson } from 'src/hooks/useForm';

export const useCommonAjaxJson = (cbk?: (type?: string) => void): [IAjaxJson] => {
  const { getList, data } = useContext(HeaderContext);
  return [
    {
      add: {
        ajax: postViewAddOrUpdate,
        convertValue: ({ view_search, ...rest }: API.postViewAddOrUpdateParams) => {
          return {
            ...rest,
            view_search: view_search?.filter(
              (item) => item?.filter_key && item?.filter_type && item?.filter_value,
            ),
          };
        },
        cbk: () => {
          getList();
          cbk?.('add');
        },
        operateName: '新增视图',
      },
      update: {
        ajax: postViewAddOrUpdate,
        convertValue: ({ view_search, ...rest }: API.postViewAddOrUpdateParams) => {
          console.log(view_search);
          console.log(
            view_search?.filter(
              (item) => item?.filter_key && item?.filter_type && item?.filter_value,
            ),
          );
          return {
            ...rest,
            view_search: view_search?.filter(
              (item) => item?.filter_key && item?.filter_type && item?.filter_value,
            ),
          };
        },
        transform: (_values, { params }) => {
          getList(
            data.view_show_id === params.view_show_id ? { view_show_id: params.view_show_id } : {},
          );
          return {};
        },
        cbk: () => {
          cbk?.('update');
        },
        operateName: '编辑视图',
      },
      delete: {
        ajax: postViewDelete,
        operateName: '删除视图',
        transform: (_values, { params }) => {
          console.log(data.view_show_id, params.view_show_id);
          getList(data.view_show_id === params.view_show_id ? { isInitial: true } : {});
          return {};
        },
        cbk: () => {
          cbk?.('delete');
        },
      },
    },
  ];
};

export const getTokenUrl = (url: string) => {
  return `${url}${localStorage.getItem('token') || '{}'}`;
};
