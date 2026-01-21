// pages/myArticle/myArticle.js
import * as api from '../../api/api.js';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    myProductList:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.getMyProductList()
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
  },
})