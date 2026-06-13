export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/blackmarket/index',
    'pages/inspiration/index',
    'pages/soulboard/index',
    'pages/meeting/index'
  ],
  window: {
    backgroundTextStyle: 'dark',
    navigationBarBackgroundColor: '#F5F0E8',
    navigationBarTitleText: '异格',
    navigationBarTextStyle: 'black',
    backgroundColor: '#F5F0E8',
    enablePullDownRefresh: false
  },
  tabBar: {
    color: '#6B6B6B',
    selectedColor: '#5C4A3D',
    backgroundColor: '#E8E0D5',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '入口'
      },
      {
        pagePath: 'pages/blackmarket/index',
        text: '黑市'
      },
      {
        pagePath: 'pages/inspiration/index',
        text: '灵感'
      },
      {
        pagePath: 'pages/soulboard/index',
        text: '灵魂板'
      }
    ]
  }
})
