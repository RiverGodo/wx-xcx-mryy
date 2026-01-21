// pages/historystudy/historystudy.js

Page({

  /**
   * 页面的初始数据
   */
  data: {
    scheme_id:0,
    scheme:{},
    scheme_user_id:0,
    stage_count:0,
    history_report:{}, //历史报告
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    console.log(options.history_report)
    this.setData({
      history_report:JSON.parse(options.history_report),
      stage_count:Number(options.stage_count),//第几阶段
      scheme:{
        scheme_id:Number(options.scheme_id),//方案id
        scheme_user_id:Number(options.scheme_user_id),//方案id
      }
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */


  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
   
  },
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },

})