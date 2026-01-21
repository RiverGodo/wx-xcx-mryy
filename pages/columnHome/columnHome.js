// pages/columnHome/columnHome.js
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import * as api from '../../api/api.js';
import SystemManager from '../../utils/systemManager.js';

Page({
  data: {
    columns: []
  },
  customData: {
    pageSize: 10,
    allLoaded: false,
    pageIndex: 0,
    is_android:true,

  },
  onLoad: function (options) {
    this.setData({
      is_android:SystemManager.getSystemInfo().platform==="ios"?false:true,
    })
  },
  onReady: function () {
  },
  onShow: function () {
    this.init();
  },
  onHide: function () {
  },
  onUnload: function () {
  },
  onPullDownRefresh: function () {
    this.init();
  },
  onReachBottom: function () {
    if (this.customData.allLoaded) {
      return;
    }
    this.customData.pageIndex++;
    this.queryColumns().then(res => {

      this.setData({
        columns: [...this.data.columns, ...res]
      })
    }).catch(error => {
      console.error(error);
    })
  },
  onShareAppMessage: function () {
    return ShareHelper.commonShare;
  },
  onPageScroll: function () {
  },

  // 初始化数据
  init() {
    if (wx.showLoading) {
      wx.showLoading({
        title: "加载中..."
      })
    }
    this.customData.pageIndex = 0;
    this.customData.allLoaded = false;
    this.queryColumns().then(res => {
      this.setData({
        columns: res
      })
      if (wx.hideLoading) {
        wx.hideLoading();
      }
      wx.stopPullDownRefresh();
    }).catch(() => {
      if (wx.hideLoading) {
        wx.hideLoading();
      }
      wx.stopPullDownRefresh();
    })
  },
  // 获取专栏
  queryColumns() {
    wx.showLoading({
      title: "加载中..."
    })
    return new Promise((resolve, reject) => {
      api.getChannelList({
        page_index: this.customData.pageIndex,
        page_size: this.customData.pageSize,
      }).then((res) => {
        console.log(res)
        res.forEach(v => {
          v.product_count = v.issue
        })
        resolve(res)
        wx.hideLoading()
      }).catch(error => {
        console.log(error);
        reject(error);
        wx.hideLoading();
      })
    })
  }
})