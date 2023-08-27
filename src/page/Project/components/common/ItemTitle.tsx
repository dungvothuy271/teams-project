import { Col, Row } from 'antd';
import React, { memo } from 'react';

const ItemTitle = ({ title, right }: { title: string; right?: React.ReactNode }) => {
  return (
    <Row justify={'space-between'} align={'middle'}>
      <Col>
        <div
          style={{
            lineHeight: '16px',
            borderLeft: '4px solid #007AEB',
            fontSize: '14px',
            fontWeight: 'bold',
            paddingLeft: '12px',
            margin: '24px 0',
          }}
        >
          {title}
        </div>
      </Col>
      <Col>{right}</Col>
    </Row>
  );
};

export default memo(ItemTitle) as typeof ItemTitle;
