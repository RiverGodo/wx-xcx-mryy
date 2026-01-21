import * as api from '../../api/api.js';
import ClickManager from '../../utils/clickManager.js';
import UserManager from '../../utils/userManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import SystemManager from '../../utils/systemManager.js';
Page({
  data: {
    scrollHeight: 0,
    citys: [],

    searchContent: '',
    searchList: [],
    isShowSearchResult: false,
  },
  onLoad: function (options) {
    api.getCityList().then(res => {
      this.setData({
        citys: res,
      })
    })
  },
  onReady: function () {
    let query = wx.createSelectorQuery();
    query.select('.area-list').boundingClientRect((rect) => {
      this.setData({
        scrollHeight: SystemManager.getSystemInfo().windowHeight - rect.top
      })
    }).exec();
  },
  onShow: function () {
    ClickManager.release();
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

  // 重置
  handleResetContent() {
    this.setData({
      searchContent: '',
      isShowSearchResult: false
    })
  },
  // 获取输入内容
  hanldeInput(e) {
    this.setData({
      searchContent: e.detail.value,
      isShowSearchResult: e.detail.value ? true : false
    })

    setTimeout(() => {
      this.setData({
        searchList: this.data.citys.filter(item => item.name.indexOf(e.detail.value) >= 0)
      })
    }, 500)
  },
  // 处理接受点击返回的文字
  citySelectedFromSearch(e) {
    this.setUserInfo({
      city_id: e.currentTarget.dataset.item.city_id,
      city_name: e.currentTarget.dataset.item.name
    }).then(_ => {
      wx.navigateBack()
    })
  },
  citySelected: function (e) {
    this.setUserInfo({
      city_id: e.detail.city_id,
      city_name: e.detail.name
    }).then(_ => {
      wx.navigateBack()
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
        console.log(payload)
        UserManager.setUserInfo(payload);
        resolve();
      }, error => {
        console.log(error);
        reject(error);
      })
    })
  }
})