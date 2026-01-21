// pages/needAuth/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    url: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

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
    let pages = getCurrentPages()

    let url = '';
    let len = pages.length - 2
    if (pages[len].options.scene) {
      url = '?' + decodeURIComponent(pages[len].options.scene)
    } else {
      if (JSON.stringify(pages[len].options) != "{}") {
        url = '?' + url
        for (let b in pages[len].options) {
          url += (b + '=' + pages[len].options[b] + '&')
        }
        url = url.substring(0, url.length - 1)
      }
    }
    this.setData({
      url: '/' + pages[len].route + url
    })
    if (wx.showLoading) {
      wx.showLoading({
        title: '请稍等',
      })
    }
    setTimeout(() => {
      if (wx.hideLoading) wx.hideLoading();
    }, 500)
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
  handleSetting: function () {
    wx.openSetting({
      success: (res) => {
        if (res.authSetting["scope.userInfo"]) {
          setTimeout(function () {
            wx.reLaunch({
              url: '../index/index'
            })
          }, 600)
        }
      },
    })
  },
  handleGetUserInfo: function (data) {
    setTimeout(() => {
      console.log(this.data.url)
      wx.reLaunch({
        url: this.data.url
      })
    }, 200)
  }
})