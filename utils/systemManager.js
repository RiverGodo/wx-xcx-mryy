let systemInfo;
let networkType;
let isConnected;
let perRpxToPx;

function init() {
  wx.getSystemInfo({
    success: (res) => {
      console.log(res)
      systemInfo = res;
      perRpxToPx = res.windowWidth / 750;
    },
    fail: (error) => {
      console.log(error);
    }
  })
  wx.getNetworkType({
    success: function (res) {
      // 返回网络类型, 有效值：
      // wifi/2g/3g/4g/unknown(Android下不常见的网络类型)/none(无网络)
      if (res.networkType == 'none') {
        isConnected = false;
      } else {
        isConnected = true;
        networkType = res.networkType
      }
    }
  })
  if (wx.onNetworkStatusChange) {
    wx.onNetworkStatusChange(function (res) {
      console.log(res)
      isConnected = res.isConnected;
      networkType = res.networkType;
    })
  }
}
function updateSystem() {
  const updateManager = wx.getUpdateManager()
  updateManager.onCheckForUpdate(function (res) {
    // 请求完新版本信息的回调
    console.log("是否有新版本："+res.hasUpdate)
    console.log(res)
  })
  updateManager.onUpdateReady(function () {
    wx.showModal({
      title: '更新提示',
      content: '新版本已经准备好，是否马上重启小程序？',
      success: function (res) {
        if (res.confirm) {
          // 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
          updateManager.applyUpdate()
        }
      }
    })
  })
  updateManager.onUpdateFailed(function () {
    // 新的版本下载失败
    wx.showModal({
      title: '更新提示',
      content: '新版本下载失败',
      showCancel: false
    })
  })
}
function getPerRpxToPx() {
  return perRpxToPx;
}

function getSystemInfo() {
  return systemInfo;
}

function getIsConnected() {
  return isConnected;
}

function getNetworkType() {
  return networkType;
}

function isShowExamHelper() {
  var value = wx.getStorageSync('isShowExamHelper');
  if (value) {
    return false;
  } else {
    wx.setStorageSync('isShowExamHelper', 'true');
    return true;
  }
}

export default {
  init,
  getPerRpxToPx,
  updateSystem,
  getSystemInfo,
  getIsConnected,
  getNetworkType,
  isShowExamHelper
}