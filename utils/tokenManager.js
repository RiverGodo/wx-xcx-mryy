// token
let token = "";
let tokenKey = "token";

// 获取token
function getToken() {
  if (token == "") {
    token = wx.getStorageSync(tokenKey);
  }
  return token;
}

// 设置token
function setToken(_token) {
  wx.setStorage(
    {
      key: tokenKey,
      data: _token
    }
  );
  token = _token;
}

export default {
  getToken,
  setToken,
}