import { Form, App } from 'antd';
import type { CascaderProps, FormInstance, FormItemProps, InputProps, SelectProps } from 'antd';
import { Rule } from 'antd/es/form';
import React, { useState, useEffect, useReducer } from 'react';

export type IAjaxJson = {
  [key in 'get' | 'update' | 'add' | string]?: {
    ajax: (params?: { [key: string]: any }) => Promise<void | any>; // 接口函数
    cbk?: (values: any, responseValues?: any) => void; // 接口成功后回调
    params?: { [key: string]: any }; // 一些数据
    transform?: (values: any, rest?: { params?: any }) => any; // 掉接口后格式化数据
    convertValue?: (values: any) => any; // 掉接口前格式化数据
    operateName?: string; // 操作名称
    isNotToSetValues?: boolean;
    isToConfirm?: boolean; // 是否显示确认狂
    isNotShowMessage?: boolean; // 不显示操作成功message
    afterMsgCbk?: () => void; // 提示结束后操作
    /** 自定义成功提示句 */
    successMsg?: string;
    /** 开始之前的操作 */
    beforeFun?: () => Promise<boolean>;
  };
};

export type IAjaxItem = IAjaxJson[keyof IAjaxJson];
// export interface IAjaxItem<GetVo = any, PostVo = any> {}

export type UseFormSettings<T> = {
  /** 初始化的时候不要调用get接口 */
  isNotToInitial?: boolean;
  values?: T;
};

export interface IUseFormHooks {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  <GetVo = any, PostVo = any>(
    v1: IAjaxJson,
    v2?: UseFormSettings<PostVo>,
  ): {
    form: FormInstance<PostVo>;
    spinning: boolean;
    onFinish: (values: PostVo, type?: keyof IAjaxJson) => Promise<void>;
    loading: boolean;
    reload: (p?: any) => Promise<void>;
    changeSpinning: (state: boolean) => void;
    changeLoading: (state: boolean) => void;
  };
}

// const useAjaxHooks = () => {};

const useFormHooks: IUseFormHooks = (ajaxJson, settings) => {
  const [form] = Form.useForm();
  const [spinning, setSpinning] = useState<boolean>(false);
  const { message } = App.useApp();

  const getInitialValues = async (p?: any) => {
    const { get } = ajaxJson;
    const {
      ajax,
      params: baseParams,
      cbk,
      transform,
      convertValue,
      isNotToSetValues = false,
    } = get || {};
    if (!ajax) return;
    setSpinning(true);
    try {
      const params = convertValue?.({ ...baseParams, ...p }) || { ...baseParams, ...p };
      const res = await ajax(params);
      const data = transform?.(res.data, { params }) || res.data;
      if (!isNotToSetValues) form.setFieldsValue(data);
      cbk?.(data, res.data);
    } catch (e) {
      message.error(e.message);
    } finally {
      setSpinning(false);
    }
  };

  const setInitialValuesStatic = (values: any) => {
    form.setFieldsValue(values);
  };

  useEffect(() => {
    console.log('first');
    if (!settings?.isNotToInitial) getInitialValues();
    if (settings?.values) setInitialValuesStatic(settings.values);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [loading, setLoading] = useState<boolean>(false);

  const onFinish = async (values: any, key?: keyof typeof ajaxJson) => {
    const {
      ajax,
      cbk,
      convertValue,
      transform,
      operateName = '操作',
      isNotShowMessage,
      afterMsgCbk,
      successMsg,
      beforeFun,
    } = ajaxJson[key || 'update'] || {};
    if (!ajax) return;
    if (beforeFun) {
      const status = await beforeFun();
      if (!status) return;
    }

    setLoading(true);
    try {
      const params = convertValue?.(values) || values;
      const res = await ajax(params);
      const data = transform?.(res.data, { params }) || res.data;
      if (!isNotShowMessage)
        message.success(successMsg || `${operateName}成功`, () => {
          afterMsgCbk?.();
        });
      cbk?.(data, res.data);
    } catch (e) {
      message.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  const changeSpinning = (state: boolean) => {
    setSpinning(state);
  };

  const changeLoading = (state: boolean) => {
    setLoading(state);
  };

  return {
    form,
    spinning,
    onFinish,
    loading,
    reload: getInitialValues,
    changeSpinning,
    changeLoading,
  };
};

type IState = {
  options?: Record<string, any>[];
  rules?: Rule[];
  formItemProps?: FormItemProps;
  fieldProps?: SelectProps | InputProps | CascaderProps;
};

export function useFormJsonReducer<T>(initialValues: { [key in keyof T]: IState }) {
  const [formJson, dispatch] = useReducer<
    React.Reducer<{ [key in keyof T]: IState }, { key: keyof T; value: IState }[]>
  >((state, values) => {
    const json = { ...state };
    for (const { key, value } of values) {
      json[key] = { ...json[key], ...value };
    }
    return json;
  }, initialValues);
  return { formJson, dispatch };
}

export type IUseFormJson = typeof useFormJsonReducer;

// type IJson = (typeof useFormJsonReducer)[keyof typeof useFormJsonReducer];

export default useFormHooks;
