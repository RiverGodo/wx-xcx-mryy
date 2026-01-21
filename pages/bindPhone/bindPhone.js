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
    isLoadingSend: false,
    phone: '',
    smsCode: ''
  },
  onLoad: function (options) {
  },
  onReady: function () {
  },
  onShow() {
    ClickManager.release();
    UserManager.getUserInfo().then((userInfo) => {
      this.setData({
        phone: userInfo.phone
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

  handleInputPhone(e) {
    this.setData({
      phone: e.detail.value
    })
  },
  handleInputSmsCode(e) {
    this.setData({
      smsCode: e.detail.value
    })
  },
  // 绑定手机号
  handleSubmit() {
    if (this.data.phone.length != 11) {
      wx.showToast({
        title: '请输入11位手机号',
        icon: 'success',
        duration: 1000
      })
      return
    }
    if (this.data.smsCode.split('').every(item => item == ' ')) {
      wx.showToast({
        title: '请输入验证码',
        icon: 'success',
        duration: 1000
      })
      return;
    }

    this.setData({
      isLoading: true
    })
    api.bindPhone({
      phone: this.data.phone,
      sms_code: this.data.smsCode
    }).then(res => {
      this.setUserInfo({ phone: this.data.phone }).then(() => {
        this.setData({
          isLoading: false
        })
        wx.navigateBack();
      }).catch(error => {
        this.setData({
          isLoading: false
        })
        console.log(error)
      })
    }).catch(error => {
      this.setData({
        isLoading: false
      })
      wx.showToast({
        title: error,
        icon: 'none',
        duration: 1000
      })
    })
  },
  handleSendMessage() {
    if (this.data.phone.length != 11) {
      wx.showToast({
        title: '请输入11位手机号',
        icon: 'success',
        duration: 1000
      })
      return
    }
    this.setData({
      isLoadingSend: true
    })
    api.getSMS({
      phone: this.data.phone
    })
      .then(res => {
        wx.showToast({
          title: '验证码发送成功',
          icon: 'success',
          duration: 1000
        })
        this.setData({
          isLoadingSend: false
        })
      })
      .catch(error => {
        console.log(error);
        this.setData({
          isLoadingSend: false
        })
      })
  },
  setUserInfo(payload) {
    return new Promise((resolve, reject) => {
      wx.showToast({
        title: '设置成功',
        icon: 'success',
        duration: 1000
      })
      UserManager.setUserInfo(payload);
      resolve();
    })
  }
})