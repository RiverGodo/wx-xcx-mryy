import * as api from '../../api/api.js';
import { uploadImg } from '../../utils/ossHelper.js';
import ClickManager from '../../utils/clickManager.js';
import UserManager from '../../utils/userManager.js';
import ShareHelper from '../../utils/shareHelper.js';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {}
  },
  onLoad: function (options) {
  },
  onReady: function () {
  },
  onShow() {
    ClickManager.release();
    if (wx.showLoading) {
      wx.showLoading({
        title: "加载中..."
      })
    }
    UserManager.getUserInfo().then((userInfo) => {
      this.setData({
        userInfo
      })
      if (wx.hideLoading) {
        wx.hideLoading();
      }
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

  // 选择地区
  goArea() {
    ClickManager.freeze(function () {
      wx.navigateTo({
        url: '../selectCity/selectCity'
      })
    })
  },
  // 修改昵称
  gotoEditNick() {
    ClickManager.freeze(function () {
      wx.navigateTo({
        url: '../editNickName/editNickName'
      })
    })
  },
  // 绑定手机号
  gotoBindPhone() {
    ClickManager.freeze(function () {
      wx.navigateTo({
        url: '../bindPhone/bindPhone'
      })
    })
  },
  takeAvatar() {
    wx.showActionSheet({
      itemList: ['拍照', '从手机相册选择'],
      success: (res) => {
        let sourceType = res.tapIndex == 1 ? 'album' : 'camera';
        wx.chooseImage({
          count: 1, // 默认9
          sizeType: ['original', 'compressed'], // 可以指定是原图还是压缩图，默认二者都有
          sourceType: [sourceType], // 可以指定来源是相册还是相机，默认二者都有
          success: (res) => {
            uploadImg(res.tempFilePaths[0], 'header_image', (data) => {
              this.setData({
                'userInfo.avatar_url': data,
              })
              this.setUserInfo({
                avatar_url: data
              })
            }, function (error) {
              console.error(error);
            })
          }
        })
      },
      fail: function (res) {
        console.log(res.errMsg)
      }
    })
  },
  selectGrade() {
    let grades = ['初中', '高中'];
    wx.showActionSheet({
      itemList: grades,
      success: (res) => {
        let item = grades[res.tapIndex] == '高中' ? 9 : 10;
        this.setData({
          'userInfo.grade_id': item,
        })
        this.setUserInfo({
          grade_id: item
        })
      },
      fail: function (res) {
        console.log(res.errMsg)
      }
    })
  },
  selectCity() {
    let date = new Date();
    let years = [date.getFullYear().toString(), (date.getFullYear() + 1).toString(), (date.getFullYear() + 2).toString(), (date.getFullYear() + 3).toString()];
    wx.showActionSheet({
      itemList: years,
      success: (res) => {
        this.setData({
          'userInfo.examination_year': years[res.tapIndex],
        })
        this.setUserInfo({
          examination_year: years[res.tapIndex]
        })
      },
      fail: function (res) {
        console.log(res.errMsg)
      }
    })
  },
  setUserInfo(payload) {
    api.setUserInfo(payload).then(res => {
      wx.showToast({
        title: '设置成功',
        icon: 'success',
        duration: 1000
      })

      UserManager.setUserInfo(payload);
    }, error => {
      console.log(error);
    })
  }
})