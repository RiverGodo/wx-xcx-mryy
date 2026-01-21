const commonShare = {
  imageUrl: "https://everyday-en.oss-cn-beijing.aliyuncs.com/base/share.jpg",
  title: '图书英语小程序',
  path: 'pages/index/index',
  success: function (res) {
    // 转发成功
    wx.showToast({
      title: '转发成功',
      icon: 'success',
      duration: 2000
    })
  },
  fail: function (res) {
    // 转发失败
  }
}

function costomShare(title, imageUrl, path) {
  return {
    imageUrl,
    title,
    path,
    success: function (res) {
      // 转发成功
      wx.showToast({
        title: '转发成功',
        icon: 'success',
        duration: 2000
      })
    },
    fail: function (res) {
      // 转发失败
    }
  }
}

export default {
  commonShare,
  costomShare
}