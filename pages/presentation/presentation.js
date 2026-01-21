// pages/presentation/presentation.js

import * as api from '../../api/api.js';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    predata_info:{},
    time:"",
    percent:"",
    loginid:"",
    exercisid:"",
    integer:0,
    decimal:0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

    this.setData({
      loginid:options.log_id,
      exercisid:options.exercise_id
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
    this.init()
  },

    /**
   * 复制按钮
   */

  copyText: function (e) {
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
  },

  handleReduce: function () {
    wx.showLoading({
      title: "加载中...",
      mask: true
    })
    wx.navigateTo({
      url: '../exchange/exchange'
    })
  },

  handleLog: function () {
    wx.showLoading({
      title: "加载中...",
      mask: true
    })
    wx.navigateTo({
      url: '../examResult/examResult?log_id=' + this.data.loginid
    })
    
  },

  init(){
    wx.showLoading({
      title: "加载中...",
      mask: true
    })
    api.getAssessResult({
      exercise_id: this.data.exercisid
    }).then((res) => {
      if (res.res_code == 1) {
        let percents = res.msg.right_percent.toFixed(2) * 100
        let times = ""
        if (res.msg.total_second < 60) {
          times = res.msg.total_second + "秒"
        }else{
          times = Math.floor(res.msg.total_second/60) + "分钟" + Math.floor(res.msg.total_second%60) + "秒"
        }
        let decimals = parseInt(res.msg.score.toString().split(".")[1])
        this.setData({
          predata_info : res.msg,
          percent:percents,
          time:times,
          loginid:res.msg.log_id,
          integer:parseInt(res.msg.score),
          decimal:decimals
        })
      }else{
        wx.showToast({
          title: res.msg
        })
      }
      wx.hideLoading();
    }).catch(error => {
      console.log(error);
    })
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

  }
})