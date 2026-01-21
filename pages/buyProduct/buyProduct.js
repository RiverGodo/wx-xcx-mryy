// pages/buyProduct/buyProduct.js
import * as api from '../../api/api.js';
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import SystemManager from '../../utils/systemManager.js';

const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    package_id: 0,
    product_id: 0,
    product_name: '',
    product_short_desc: '',
    cover_img: '',
    product_desc: '',
    exercise_id: 0,
    is_android:true,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    app.isFinishInitData(() => {
      this.setData({
        is_android:SystemManager.getSystemInfo().platform==="ios"?false:true,
        product_id: options.product_id,
        package_id: options.package_id,
      })
      ClickManager.release();
      this.init();
    })
   
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {
    return ShareHelper.commonShare;
  },

  // 初始化
  init() {
    wx.showLoading({
      title: "加载中..."
    })
    api.getProductDetail({
      product_id: this.data.product_id
    }).then((res) => {
      res.detail = res.detail.replace(/<img/g, '<img class="image"')
      this.setData({
        ...res
      })
      wx.setNavigationBarTitle({
        title: res.product_name
      })
      wx.hideLoading()
    })
  },

  // 购买
  buy() {
    var that = this;

    if (that.data.price != 0) {
      api.getSign({ related_id: that.data.product_id, type: 2 }).then(res => {
        wx.requestPayment({
          'timeStamp': res.timeStamp,
          'nonceStr': res.nonceStr,
          'package': res.package,
          'signType': res.signType,
          'paySign': res.paySign,
          'success': function (success_res) {
            api.getOrder({ order_id: res.order_id }).then(res => {
              wx.redirectTo({
                url: '../product/product?product_id=' + that.data.product_id + '&package_id=' + that.data.package_id
              })
            })
            wx.showToast({
              title: '购买成功',
              icon: 'success',
              duration: 2000
            })

          },
          'fail': function (fail_res) {
            wx.showToast({
              title: '支付失败',
              duration: 2000
            })
          }
        })
      });
    } else {
      api.buyFree({ related_id: that.data.product_id, type: 2 }).then(res => {
        wx.showToast({
          title: '获取成功',
          icon: 'success',
          duration: 2000
        })
        wx.redirectTo({
          url: '../product/product?product_id=' + this.data.product_id + '&package_id=' + this.data.package_id
        })
      });
    }
  }
})