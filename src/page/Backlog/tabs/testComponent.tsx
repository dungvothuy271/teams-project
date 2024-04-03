import React, { useEffect } from 'react';

const MyReactComponent = ({ message }) => {
  useEffect(() => {
    console.log("888888+++-----");
  }, [])
  return <div>{message}</div>;
};

export default MyReactComponent;
