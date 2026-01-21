// pages/productHome/productHome.js
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import * as api from '../../api/api.js';
import SystemManager from '../../utils/systemManager.js';

Page({
  data: {
    products: []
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
        products: [...this.data.products, ...res]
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
        products: res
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
  // 获取文章
  queryColumns() {
    wx.showLoading({
      title: "加载中..."
    })
    return new Promise((resolve, reject) => {
      api.getProductList({
        page_index: this.customData.pageIndex,
        page_size: this.customData.pageSize,
      }).then((res) => {

        res.map(item => {
          if (item.packages) {
            item.package_id = item.packages[0].package_id;
            item.package_name = item.packages[0].package_name;
            item.package_type = item.packages[0].package_category_name;
          } else {
            item.package_id = 0;
            item.package_name = '';
            item.package_type = '';
          }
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