// pages/myValueadded/myValueadded.js
import * as api from '../../api/api.js';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    myValueAddedBookList:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.getMyValueAddedBookList()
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
  // 获取兑换过增值服务的图书列表
  getMyValueAddedBookList() {
    api.getMyValueAddedBooks({
      page_size: 100
    }).then(res => {
      console.log(res)
      this.setData({
        myValueAddedBookList: res.data.rows
      })
    })
  }
})