import UserManager from 'utils/userManager.js';
import SystemManager from 'utils/systemManager.js';
import TokenManager from 'utils/tokenManager.js';
var tdweapp = require('./utils/talkingdata/tdweapp.js');
App({
  onLaunch: function (options) {
    //检测是否有新的版本
    SystemManager.updateSystem(); 
    //初始化数据
    SystemManager.init();
    //获取数据库版本信息，如果和本地相同，则显示违规视频
    UserManager.getVersion().then(res=>{
      this.globalData.show_illegal_video=(this.globalData.sys_version===res)
    })
  },
  checkLogin() {
    var that = this
    return new Promise((resolve, reject) => {
      // 如果有token则直接获取用户信息
      if (TokenManager.getToken()) {
        UserManager.getUserInfo().then((res) => {
          that.globalData.userInfo = res
          resolve();
        }).catch(error => {
          reject(error)
        });
      } else {
        UserManager.login().then(() => {
          resolve();
        }).catch(error => {
          reject(error)
        })
      }
    })
  },
  // 初始化，检测是否登录，返回各项初始数据
  isFinishInitData(cb) {
    this.checkLogin().then(res => {
      cb()
    }).catch(err => {
      // wx.navigateTo({
      //   url: '../loadError/loadError'
      // })
    })
  },
  onShow: function (options) {
    console.log('envVersion', __wxConfig);
    __wxConfig ={}
    console.log('envVersion', __wxConfig);
  },
  onHide: function () {
  },
  onError: function (msg) {
    console.log(msg)
  },
  globalData: {
    webViewSrc: '',
    userInfo:{},
    sys_version:"1.3.7",//当前系统版本号,每次上传代码要修改
    show_illegal_video:true,//是否显示违规视频
  }
})