import { useEffect } from 'react';
import { useDidShow, useDidHide } from '@tarojs/taro';
import CallAlert from '@/components/CallAlert';
// 全局样式
import './app.scss';

function App(props) {
  useEffect(() => {});

  useDidShow(() => {});

  useDidHide(() => {});

  return (
    <>
      {props.children}
      <CallAlert />
    </>
  );
}

export default App;
