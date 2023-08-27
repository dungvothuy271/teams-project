import { Modal, Form, Spin, type FormProps, type ModalProps, FormInstance } from 'antd';
import { NamePath } from 'antd/es/form/interface';
import React, { useImperativeHandle, useState } from 'react';
import { ReactNode } from 'react';
import useFormHooks, { IAjaxJson, UseFormSettings } from 'src/hooks/useForm';

declare module 'react' {
  function forwardRef<T, P = {}>(
    render: (props: P, ref: React.Ref<T>) => React.ReactElement | null,
  ): (props: P & React.RefAttributes<T>) => React.ReactElement | null;

  function memo<P extends object>(
    Component: FunctionComponent<P>,
    propsAreEqual?: (prevProps: Readonly<P>, nextProps: Readonly<P>) => boolean,
  ): NamedExoticComponent<P>;
}

export type FormModalInstance = {
  reload: (p?: any) => void;
  show: (
    formData: any,
    settings?: { title?: string; type?: keyof IAjaxJson; isToReload?: boolean },
  ) => void;
  hide: () => void;
  onFinish: (values: any, type?: string) => Promise<void>;
  formRef: FormInstance<any>;
  getFieldsValue: () => any;
  setFieldValue: (key: NamePath, value: any) => void;
};

type RecursivePartial<T> = T extends object
  ? {
      [P in keyof T]?: T[P] extends (infer U)[]
        ? RecursivePartial<U>[]
        : T[P] extends object
        ? RecursivePartial<T[P]>
        : T[P];
    }
  : any;

function FormModalWithoutRef<T extends object>(
  {
    children,
    hooks,
    formProps,
    modalProps,
  }: {
    children?: ReactNode;
    hooks?: { json?: IAjaxJson; setting?: UseFormSettings<T> };
    formProps?: FormProps;
    modalProps?: ModalProps;
  },
  ref: React.ForwardedRef<FormModalInstance>,
) {
  // const [form] = Form.useForm<T>();
  const [open, setOpen] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [ajaxKey, setAjaxKey] = useState<keyof IAjaxJson>('add');
  const [baseData, setBaseData] = useState<T>(undefined);

  const { loading, onFinish, reload, form, spinning,  } = useFormHooks<object, T>(
    hooks?.json,
    {
      isNotToInitial: true,
    },
  );

  // useEffect(() => {}, []);

  useImperativeHandle(ref, () => {
    return {
      reload,
      show: (data: RecursivePartial<T>, { title: t, type = 'add', isToReload }) => {
        setAjaxKey(type);
        setTitle(t);
        if (isToReload) {
          reload(data);
        } else {
          form.setFieldsValue(data);
        }

        setBaseData(data as unknown as T);
        setOpen(true);
      },
      hide: () => {
        setOpen(false);
      },
      onFinish,
      getFieldsValue: () => {
        return form.getFieldsValue();
      },
      setFieldValue: (key: NamePath, value: any) => {
        form.setFieldValue(key, value);
      },
      formRef: form,
    };
  });

  return (
    <Modal
      open={open}
      onCancel={() => {
        setOpen(false);
      }}
      destroyOnClose={true}
      width="60%"
      title={title}
      confirmLoading={loading}
      centered={true}
      // forceRender={true}
      onOk={async () => {
        // setLoading(true)
        // changeLoading(true);
        try {
          console.log(123, ajaxKey);
          const values = await form.validateFields();
          onFinish({ ...baseData, ...values }, ajaxKey);
        } catch {
          console.log('error');
        } finally {
          // changeLoading(false);
          // setLoading(true)
        }
      }}
      maskClosable={false}
      {...modalProps}
    >
      <Spin spinning={spinning}>
        <Form
          form={form}
          preserve={false}
          labelCol={{ span: 4, offset: 3 }}
          wrapperCol={{ span: 14 }}
          colon={false}
          {...formProps}
        >
          {children}
        </Form>
      </Spin>
    </Modal>
  );
}

const FormModal = React.forwardRef(FormModalWithoutRef);

export default FormModal;
