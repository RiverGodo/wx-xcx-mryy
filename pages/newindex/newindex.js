//index.js
import UserManager from '../../utils/userManager.js';
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import * as api from '../../api/api.js';
import SystemManager from '../../utils/systemManager.js';

var app = getApp();

Page({
  data: {
    // banners: [],
    topdatas:"",
    columns: [],
    products: [],
    test: [],
    is_android:true,
    swiperpre:"30rpx",
    swipernex:"200rpx"
  },
  customData: {
    pageSize: 10,
    allLoaded: false,
    pageIndex: 1,
  },
  onLoad: function (options) {
   
    this.setData({
      is_android:SystemManager.getSystemInfo().platform==="ios"?false:true,
    })
    // 判断是否需要显示基本信息窗口
    // if (UserManager.getInitCompleted()) {
    //   if (UserManager.getShouldShowBaseInfo()) {
    //     this.setData({
    //       showBaseInfoWindow: true
    //     })
    //   }
    // } else {
    //   UserManager.setShowBaseInfoCallBack(() => {
    //     this.setData({
    //       showBaseInfoWindow: true
    //     })
    //   })
    // }
    this.customData.pageIndex = 1;
    this.customData.allLoaded = false;
    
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
    this.customData.pageIndex = 1;
    this.customData.allLoaded = false;
    this.queryProducts().then((res) => {
      this.setData({
        products: res,
      })
    })
    this.init();
  },
  onReachBottom: function () {
    if (this.customData.allLoaded) {
      return;
    }
    this.customData.pageIndex++;
    this.queryProducts().then(res => {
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
    this.queryProducts().then((res) => {
      this.setData({
        products: res,
      })
    })
    Promise.all([
      // api.getBannerList(),
      api.getModuleList({ module_type:"choiceness", page_num: 1, page_size: 4 }),
    ]).then(values => {
      this.setData({
        // banners: values[0],
        columns: values[0].data.result,
        topdatas: values[0].data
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
  // 获取训练营
  queryProducts() {
    wx.showLoading({
      title: "加载中..."
    })
    return new Promise((resolve, reject) => {
      api.getModuleList({
        module_type:"camp",
        page_num: this.customData.pageIndex,
        page_size: this.customData.pageSize,
      }).then((res) => {
        if (res.data.result.length < this.customData.pageSize) {
          this.customData.allLoaded = true; // 若数据已全部获取完毕
        }
        // 处理课程所属的专栏，只保留一个
        // res.data.result.map(item => {
        //   if (item.packages) {
        //     item.package_id = item.packages[0].package_id;
        //     item.package_name = item.packages[0].package_name;
        //     item.package_type = item.packages[0].package_category_name;
        //   } else {
        //     item.package_id = 0;
        //     item.package_name = '';
        //     item.package_type = '';
        //   }
        // })
        resolve(res.data.result);
        wx.hideLoading();
      }).catch(error => {
        console.log(error);
        reject(error);
        wx.hideLoading();
      })
    })
  },
  swiperChange(e){
    
    if (e.detail.current === 0) {
      this.setData({
        swiperpre:"30rpx",
        swipernex:"200rpx"
      })
    }else{
      this.setData({
        swiperpre:"200rpx",
        swipernex:"30rpx"
      })
    }
  },
  jumpStudy(){
    wx.switchTab({
      url: '../study/study'
    })
  },
  jumpMemorizewordsLittleProgram(){
    wx.navigateToMiniProgram({
      appId: 'wxe37791c272b7d66b',
      path: '/pages/index/index',
      extraData: {},
      success(res) {
        // 打开成功
      }
    })
  }
})
