// pages/bookValueAddedDetail/index.js
import * as api from '../../api/api.js';
import ClickManager from '../../utils/clickManager.js';
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    bookParams: {},
    bookValueAddList: []
  },
  tapItem: function (e) {
    let param = e.currentTarget.dataset.param
    let urlParam = ''
    if(param.type==4){
      this.navigateToProgress(param.url)
      return false;
    }
    switch (param.type) {
      case 2:
        urlParam = '/pages/product/product?product_id'
        break;
      case 1:
        urlParam = '/pages/column/column?package_id'
        break;
      case 3:
        urlParam = '/pages/examSingle/examSingle?exam'
        break;
      default:
        break;
    }
    wx.navigateTo({
      url: `${urlParam}=${param.object_id}`
    })
  },
  //跳转背单词小程序
  navigateToProgress(_url){
    wx.navigateToMiniProgram({
      appId:"wxe37791c272b7d66b",
      path:_url,
      success:function(e){
        console.log(e) 
        console.log(_url)
      },
      fail:function(e){
        console.log(e) 
      },
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    app.isFinishInitData(() => {
      this.handleGetBookValueAddList(Number(options.book_id))
      this.handleGetBookDetail(Number(options.book_id))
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
  handleGetBookValueAddList: function (book_id) {
    api.getBookValueAddList({
      book_id: book_id
    }).then(res => {
      this.setData({
        bookValueAddList: res.data
      })
    })
  },

  handleGetBookDetail: function (book_id) {
    api.getBookDetail({
      book_id: book_id
    }).then(res => {
      this.setData({
        bookParams: res.data
      })
    })
    // api.getSubjectList().then(res => {
    //   console.log(res)

    // })

  }
})