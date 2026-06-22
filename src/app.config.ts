export default defineAppConfig({
  pages: [
    'pages/queue/index',
    'pages/reception/index',
    'pages/messages/index',
    'pages/mine/index',
    'pages/customer-detail/index',
    'pages/referral/index',
    'pages/checkout/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#2d7ff9',
    navigationBarTitleText: '医美接诊',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#86909c',
    selectedColor: '#2d7ff9',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/queue/index',
        text: '今日队列'
      },
      {
        pagePath: 'pages/reception/index',
        text: '我的接诊'
      },
      {
        pagePath: 'pages/messages/index',
        text: '消息中心'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
