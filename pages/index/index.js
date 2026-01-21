//index.js
import UserManager from '../../utils/userManager.js';
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import * as api from '../../api/api.js';
import SystemManager from '../../utils/systemManager.js';

var app = getApp();

Page({
  data: {
    banners: [],
    columns: [],
    products: [],
    test: [],
    is_android:true,
  },
  customData: {
    pageSize: 3,
    allLoaded: false,
    pageIndex: 0,
  },
  onLoad: function (options) {
   
    this.setData({
      is_android:SystemManager.getSystemInfo().platform==="ios"?false:true,
    })
    this.customData.pageIndex = 0;
    this.customData.allLoaded = false;
    this.queryProducts().then((res) => {
      this.setData({
        products: res,
      })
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
    this.customData.pageIndex = 0;
    this.customData.allLoaded = false;
    this.queryProducts().then((res) => {
      this.setData({
        products: res,
      })
    })
    this.init();
  },
  onReachBottom: function () {
    // if (this.customData.allLoaded) {
    //   return;
    // }
    // this.customData.pageIndex++;
    // this.queryProducts().then(res => {
    //   this.setData({
    //     products: [...this.data.products, ...res]
    //   })
    // }).catch(error => {
    //   console.error(error);
    // })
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
    Promise.all([
      api.getBannerList(),
      // 获取专栏
      api.getChannelList({ page_index: 0, page_size: 3 }),
    ]).then(values => {
      this.setData({
        banners: values[0],
        columns: values[1],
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
  // 点击banner
  bannerTap(event) {
    let href = event.currentTarget.dataset.href;
    var fdStart = href.indexOf("http");
    if (fdStart == 0) {
      ClickManager.freeze(function () {
        app.globalData.webViewSrc = href;
        wx.navigateTo({
          url: "../webView/webView"
        })
      })
    } else if (fdStart == -1) {
      ClickManager.freeze(function () {
        wx.navigateTo({
          url: href
        })
      })
    }
  },
  // 获取新产品
  queryProducts() {
    wx.showLoading({
      title: "加载中..."
    })
    return new Promise((resolve, reject) => {
      api.getProductList({
        page_index: this.customData.pageIndex,
        page_size: this.customData.pageSize,
      }).then((res) => {
        if (res.length < this.customData.pageSize) {
          this.customData.allLoaded = true; // 若数据已全部获取完毕
        }
        // 处理课程所属的专栏，只保留一个
        res.map(item => {
          if (item.packages) {
            item.package_id = item.packages[0].package_id;
            item.package_name = item.packages[0].package_name;
            item.package_type = item.packages[0].package_category_name;
          } 
          else {
            item.package_id = 0;
            item.package_name = '';
            item.package_type = '';
          }
        })
        resolve(res);
        wx.hideLoading();
      }).catch(error => {
        console.log(error);
        reject(error);
        wx.hideLoading();
      })
    })
  },
  handleMoreColumn(){
    wx.navigateTo({
      url: '../columnHome/columnHome',
    })
  },
  handleMoreProduct(){
    wx.navigateTo({
      url: '../productHome/productHome',
    })
  }
})
