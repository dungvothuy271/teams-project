import { Form, type FormItemProps } from 'antd';
import React, { Fragment, memo } from 'react';

export type BlankFormItemProps<T> = Pick<FormItemProps<T>, 'name' | 'children'>;
// export type

// const BlankFormItem = () => {
//   return <Form.Item></Form.Item>;
// };
function BlankFormItemWrapper<T>({ item }: { item: BlankFormItemProps<T> }) {
  return (
    <Form.Item style={{ marginBottom: 0, height: 0, overflow: 'hidden' }} {...item}>
      <div></div>
    </Form.Item>
  );
}

export const BlankFormItem = memo(BlankFormItemWrapper) as typeof BlankFormItemWrapper;

function BlankFormListWrapper<T>({ list }: { list: BlankFormItemProps<T>[] }) {
  return (
    <Fragment>
      {list.map((item, i) => (
        <BlankFormItem key={i} item={item}></BlankFormItem>
      ))}
    </Fragment>
  );
}

export const BlankFormList = memo(BlankFormListWrapper) as typeof BlankFormListWrapper;
