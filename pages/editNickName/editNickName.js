import * as api from '../../api/api.js';
import ClickManager from '../../utils/clickManager.js';
import UserManager from '../../utils/userManager.js';
import ShareHelper from '../../utils/shareHelper.js';
Page({
  /**
   * 页面的初始数据
   */
  data: {
    isLoading: false,
    nickname:'',
  },
  onLoad: function (options) {
  },
  onReady: function () {
  },
  onShow: function () {
    ClickManager.release();
    UserManager.getUserInfo().then((userInfo) => {
      this.setData({
        nickname: userInfo.nickname
      })
    })
  },
  onHide: function () {
  },
  onUnload: function () {
  },
  onPullDownRefresh: function () {
  },
  onReachBottom: function () {
  },
  onShareAppMessage: function () {
    return ShareHelper.commonShare;
  },
  onPageScroll: function () {
  },

  // 获取输入信息
  handleGetInputValue(e) {
    this.setData({
      nickname: e.detail.value
    })
  },
  // 提交
  handleSubmit() {
    this.setData({
      isLoading: true
    })
    this.setUserInfo({
      nickname: this.data.nickname
    }).then(_ => {
      this.setData({
        isLoading: false
      })
      wx.navigateBack();
    }).catch(error => {
      this.setData({
        isLoading: false
      })
      console.log(error);
    })
  },
  setUserInfo(payload) {
    return new Promise((resolve, reject) => {
      api.setUserInfo(payload).then(res => {
        wx.showToast({
          title: '设置成功',
          icon: 'success',
          duration: 1000
        })

        UserManager.setUserInfo(payload);
        resolve();
      }, error => {
        console.log(error);
        reject(error);
      })
    })
  }
})