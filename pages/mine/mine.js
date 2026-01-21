import ClickManager from '../../utils/clickManager.js';
import UserManager from '../../utils/userManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import * as api from '../../api/api.js';
const app = getApp();
Page({
  data: {
    selectedItem: 0,
    userInfo: {},
    studyRecord: {},
    packages: [],
    myPackageList: [],
    myProductList: [],
    myValueAddedBookList: [],
  },

  onLoad: function (options) {},
  onReady: function () {},
  onShow: function () {
    app.isFinishInitData(() => {
      if (wx.showLoading) {
        wx.showLoading({
          title: "加载中..."
        })
      }

      Promise.all([
        UserManager.getUserInfo(),
        api.getSubscribeList(),
        api.getStudyRecordList()
      ]).then(values => {
        this.setData({
          userInfo: values[0],
          packages: values[1],
          studyRecord: values[2],
        })
        if (wx.hideLoading) {
          wx.hideLoading();
        }
      })

      this.getMyPackageList();
      this.getMyProductList();
      this.getMyValueAddedBookList();
    })

  },
  onHide: function () {},
  onUnload: function () {},
  onPullDownRefresh: function () {},
  onReachBottom: function () {},
  onShareAppMessage: function () {
    return ShareHelper.commonShare;
  },

  exchange() {
    // ClickManager.freeze(function () {
     
    // })
    wx.navigateTo({
      url: '../exchange/exchange'
    })
  },
  cancelSubscript() {
    api.getSubscribeList({}).then((res) => {
      wx.showToast({
        title: '成功取消订阅！',
        icon: 'success',
        duration: 2000
      })
      this.setData({
        packages: res
      })
    })
  },
  gotoEditInfo() {
    ClickManager.freeze(function () {
      wx.navigateTo({
        url: '../userInfoEdit/userInfoEdit'
      })
    })
  },
  gotostudyRecord() {
    ClickManager.freeze(function () {
      wx.navigateTo({
        url: '../studyRecord/studyRecord'+""
      })
    })
  },
  gotowrongQueBook() {
    ClickManager.freeze(function () {
      wx.navigateTo({
        url: '../wrongQuestionBook/wrongQuestionBook'
      })
    })
  },
  gotoNewWordBook() {
    ClickManager.freeze(function () {
      wx.navigateTo({
        url: '../newWordBook/newWordBook'
      })
    })
  },
  tapMyLink(event) {
    this.setData({
      selectedItem: event.currentTarget.dataset.num
    })
  },
  changePage(e){
    let target = e.currentTarget.dataset.page
    wx.navigateTo({
      url: `/pages/${target}/${target}`
    })
  },
 
  getMyProductList() {
    api.getMyProductList({}).then((res) => {
      // 处理课程所属的专栏，只保留一个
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
      this.setData({
        myProductList: res
      })
    })
  }
})