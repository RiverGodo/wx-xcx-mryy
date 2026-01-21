// pages/myCoupon/myCoupon.js
const app = getApp();
import * as api from '../../api/api.js';
import { dateFormat } from '../../utils/formate'
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo:{},
    couponList:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    app.checkLogin().then(()=>{
      this.setData({
        userInfo:app.globalData.userInfo
      })
      api.coupons({user_id:this.data.userInfo.user_id}).then(res=>{
        res.data.coupon_list.forEach(v => {
          v.end_time = dateFormat(v.end_time, 'YYYY-MM-DD')
          v.begin_time = dateFormat(v.begin_time, 'YYYY-MM-DD')
          v.left = (new Date(v.end_time) - new Date(v.begin_time)) /(1*24*60*60*1000)
        })
        this.setData({
          couponList:res.data.coupon_list
        })
      })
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

  },
  copyTxt(e){
    wx.setClipboardData({
      data: e.currentTarget.dataset.text,
      success: function (res) {
        wx.getClipboardData({
          success: function (res) {
            wx.showToast({
              title: '复制成功'
            })
          }
        })
      }
    })
  }
})