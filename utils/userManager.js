import TokenManager from './tokenManager.js';
import * as api from '../api/api.js';

let showBaseInfoCallBack;
let shouldShowBaseInfo = false;
let initCompleted = false;
let userInfo;

// 获取用户信息
function getUserInfo() {
  return new Promise((resolve, reject) => {
    if (!userInfo) {
      api.getUserInfo().then(res => {
        userInfo = res;
        resolve(userInfo);
      }).catch(error => {
        reject(error);
      });
    } else {
      resolve(userInfo);
    }
  })
}
// 获取系统版本信息
function getVersion() {
  return new Promise((resolve, reject) => {
      api.getVersionList().then(res => {
        resolve(res.data[0].version_num);
      }).catch(error => {
        reject(error);
      });
  })
}
// 设置用户信息
function setUserInfo(_userInfo) {
  if (userInfo) {
    for (let propName in _userInfo) {
      userInfo[propName] = _userInfo[propName];
    }
  } else {
    userInfo = _userInfo;
  }
}

// 设置显示基本信息回调
function setShowBaseInfoCallBack(func) {
  showBaseInfoCallBack = func;
}

// 获取是否需要显示基本信息
function getShouldShowBaseInfo() {
  return shouldShowBaseInfo;
}

// 返回是否初始化完成
function getInitCompleted() {
  return initCompleted;
}

// 登录
function login() {
  return new Promise((resolve, reject) => {
    // 微信登录
    wx.login({
      success: (wx_login_res) => {
        
        // 微信获取个人信息
        wx.getUserInfo({
          success: (wx_user_info_res) => {
            // 服务端登录
            api.wxLogin({
              ...wx_user_info_res,
              code: wx_login_res.code
            }).then(login_res => {
              // 登录成功
              TokenManager.setToken(login_res.token);

              // 如果需要显示基本信息窗口则调用回调
              if (login_res.is_need_show_baseInfo) {
                if (showBaseInfoCallBack) {
                  showBaseInfoCallBack();
                }
                shouldShowBaseInfo = true;
              }
              initCompleted = true;

              resolve();
            }).catch(error => {
              reject(error);
            });
          },
          // 获取个人信息失败
          fail: (err) => {
            wx.getSetting({
              success: (res) => {
                if(!res.authSetting["scope.userInfo"]){
                  wx.navigateTo({
                    url: "../authorization/authorization"
                  })
                }
              }
            })
            reject();
          }
        })
      },
      // 微信登录失败
      fail: () => {
        reject();
      }
    })
  })
}

export default {
  login,
  getUserInfo,
  getVersion,
  setUserInfo,
  setShowBaseInfoCallBack,
  getShouldShowBaseInfo,
  getInitCompleted,
}