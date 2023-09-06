import React from 'react';

function ReadOnly({ type }) {
  switch (type) {
    case 'input':
      return <></>;
    default:
      return <></>;
  }
}

export default ReadOnly;
