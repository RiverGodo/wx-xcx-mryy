import TokenManager from '../utils/tokenManager.js';

 const baseURL = "https://api.tl100.com/everyday_en/";
//  const baseURL = "http://api.xuege100.com/everyday_en_test/";
 const base_url_user = "https://api.tl100.com/user/";
// const base_url_user = "http://192.168.6.187:4041/user/";
// const baseURL = "http://192.168.6.187:4041/everyday_en/";
// 版本检查
export function getVersionList() {
  return post('api/v3.0/version/getVersionList')
}
// 获取banner列表
export function getBannerList() {
  return post('api/v1.0/banner/getBannerList')
}

// 获取channel列表
export function getChannelList(payload) {
  return post('api/v3.0/packages/getList', payload)
}

//获取模块列表
export function getModuleList(payload) {
  return post('api/v3.0/module/getModuleList', payload)
}

// 获取channel详情
export function getChannelDetail(payload) {
  return post('api/v3.0/packages/getDetail', payload)
}
// 预约训练营
export function subscribeCamp(payload) {
  return post('api/v3.0//packages/subscribe', payload)
}
// 获取城市列表
export function getCityList() {
  return post('api/v1.0/city/getList')
}
// 获取学科列表
export function getSubjectList(payload){
  return post('api/v1.0/subject/getList',payload)
}
// 获取评论列表
export function getCommentList(payload) {
  return post('api/v1.0/comment/getList', payload)
}

// 添加评论
export function addComment(payload) {
  return post('api/v1.0/comment/addComment', payload)
}

// 获取各种数量
export function getStudyRecordList() {
  return post('api/v3.0/my_study/getRecord')
}

// 获取学习记录列表
export function getExerciseDetailList() {
  return post('api/v3.0/my_study/getExerciseDetail')
}

// 获取错题本数据
export function getWrongNote() {
  return post('api/v3.0/my_study/getWrongNote')
}

// 删除错题
export function removeWrongNote(payload) {
  return post('api/v3.0/my_study/removeWrongNote', payload)
}

// 获取生词本数据
export function getNewWordNote() {
  return post('api/v1.0/my_study/getNewWordNote')
}

// 添加生词
export function addNewWord(payload) {
  return post('api/v1.0/my_study/addNewWord', payload)
}

// 删除生词
export function removeNewWord(payload) {
  return post('api/v1.0/my_study/removeNewWordNote', payload)
}

// 获取文章列表
export function getProductList(payload) {
  return post('api/v3.0/product/getList', payload)
  // return post('api/v3.0/product/getListTest', payload)
}

// 获取产品详情
export function getProductDetail(payload) {
  return post('api/v3.0/product/getDetail', payload)
  // return post('api/v3.0/product/getDetailTest', payload)
}

// 获取考试
export function getQuestionList(payload) {
  return post('api/v3.0/question/getList', payload)
}
// 获取测评题
export function getEvaluationQuestionList(payload) {
  return post('api/v3.0/question/getEvaluationQuestionList', payload)
}
// 提交用户测评并生成报告 仅用第一次
export function submitEvaluation(payload) {
  return post('api/v3.0/question/submitEvaluation', payload)
}
// 获取测评报告
export function getEvaluationReport(payload) {
  return post('api/v3.0/question/getEvaluationReport', payload)
}
// 获取用户方案列表
export function getUserSchemeList(payload) {
  return post('api/v3.0/question/getUserSchemeList', payload)
}
// 获取用户方案详情
export function getUserSchemeInfo(payload) {
  return post('api/v3.0/question/getUserSchemeInfo', payload)
}
// 获取用户方案/测评答题记录
export function getUserEvaluationAnswers(payload) {
  return post('api/v3.0/question/getUserEvaluationAnswers', payload)
}
// 获取题目分类
export function getCategory(payload) {
  return post('api/v1.0/question/getCategory', payload)
}

// 提交答案
export function submitAnswer(payload) {
  return post('api/v3.0/question/submitAnswer', payload)
}
// 方案测评
export function submitSchemeEvaluation(payload) {
  return post('api/v3.0/question/submitSchemeEvaluation', payload)
}
export function getExerciseAnswerResult(payload) {
  return post('api/v3.0/my_study/getExerciseAnswerResult', payload)
}

// 获取问题详情
export function getQuestionDetail(payload) {
  return post('api/v3.0/my_study/getWrongQuestionDetail', payload)
}
// 获取方案答题
export function getSchemeQuestionList(payload) {
  return post('api/v3.0/question/getSchemeQuestionList', payload)
}
// 添加方案题答案
export function addSchemeQuestionAnswers(payload) {
  return post('api/v3.0/question/addSchemeQuestionAnswers', payload)
}
// 获取考试结果
export function getExerciseResult(payload) {
  return post('api/v1.0/question/getExerciseResult', payload)
}

// 获取订阅列表
export function getSubscribeList() {
  return post('api/v1.0/my_package/getList')
}

// 订阅专栏
export function subscriptionPackage(payload) {
  return post('api/v1.0/my_package/subscriptionPackage', payload)
}

// 取消订阅
export function cancelSubscript(payload) {
  return post('api/v1.0/my_package/cancelSubscriptionPackage', payload)
}


// 用户微信登录
export function wxLogin(payload) {
  return post('api/v1.0/user/wxLogin', payload)
}

// 获取用户信息
export function getUserInfo() {
  return post('api/v1.0/user/getUserinfo')
}

// 修改用户信息
export function setUserInfo(payload) {
  return post('api/v1.0/user/setUserinfo', payload)
}

// 绑定手机号
export function bindPhone(payload) {
  return post('api/v1.0/user/bindPhone', payload)
}

// 绑定手机号
export function getSMS(payload) {
  return post('api/v1.0/user/sendSmsCode', payload)
}

// 获取签名
export function getSign(payload) {
  return post('api/v3.0/my_package/getSign', payload)
}

// 获取签名
export function buyFree(payload) {
  return post('api/v3.0/my_package/buyFreeGoods', payload)
}

// 获取订单信息
export function getOrder(payload) {
  return post('api/order/getWxOrder', payload)
}

// 获取我的专栏
export function getMyPackageList(payload) {
  return post('api/v3.0/my_package/getMyPackageList', payload)
}


// 获取我的文章
export function getMyProductList(payload) {
  return post('api/v3.0/my_package/getMyProductList', payload)
}

export function getSignUpExByPhone(payload) {
  return post('api/v3.0/user_bind/getSignUpExByPhone', payload)
}

export function getExByCode(payload) {
  return post('api/v3.0/user_bind/getExByCode', payload)
}

export function preBuy(payload) {
  return post('api/v3.0/product/preBuy', payload)
}

// 根据book_id 获取该图书的增值内容
export function getBookValueAddList(payload) {
  return post2('api/v3.0/appreciation/getContent', payload)
}

// 根据book_id 获取图书详情
export function getBookDetail(payload) {
  return post2('api/v3.0/appreciation/getBookInfo', payload)
}
// 获取我的增值服务图书列表
export function getMyValueAddedBooks(payload) {
  return post2('api/v3.0/appreciation/myBooks', payload)
}

// 获取该用户可获取的所有优惠券
export function getMCoupons(payload) {
  return get_for_user_center('api/user/mCoupons', payload)
}

// 获取用户所有优惠券
export function coupons(payload) {
  return get_for_user_center('api/user/coupons', payload)
}

// 获取用户会员信息

export function getMemberInfo(payload) {
  return get_for_user_center('api/user/getMemberInfo', payload)
}

// 领取优惠券
export function getMCoupon(payload) {
  return post_for_user_center('api/user/getMCoupon', payload)
}

//获取分级营测评报告
export function getAssessResult(payload){
  return post2('api/v3.0/question/getAssessResult', payload)
}
// 获取自适应测评题
export function getAdaptEvaluationQuestionList(payload){
  return post('api/v3.0/question/getAdaptEvaluationQuestionList', payload)
}
// 提交自适应测评题，生成报告
export function submitAdaptEvaluation(payload){
  return post('api/v3.0/question/submitAdaptEvaluation', payload)
}
// 获取自适应测评题报告
export function getAdaptEvaluationReport(payload){
  return post('api/v3.0/question/getAdaptEvaluationReport', payload)
}

function get_for_user_center(url, payload = {}) {
  // 拼接token
  // if (!payload.token) {
  //   payload = {
  //     ...payload,
  //     token: TokenManager.getToken()
  //   }
  // }

  return new Promise((resolve, reject) => {
    wx.request({
      url: base_url_user + url,
      method: "GET",
      data: payload,
      header: {
        'content-type': 'application/json'
      },
      success: function (res) {
        if (res.data.res_code == 1) {
          resolve(res.data);
        }
        else {
          reject(res.data);
        }
      },
      fail: function (error) {
        reject(error);
      }
    })
  })
}
function post_for_user_center(url, payload = {}) {
  // 拼接token
  if (!payload.token) {
    payload = {
      ...payload,
      token: TokenManager.getToken()
    }
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: base_url_user + url,
      method: "POST",
      data: payload,
      header: {
        'content-type': 'application/json'
      },
      success: function (res) {
        if (res.data.res_code == 1) {
          resolve(res.data);
        }
        // else if (res.data.res_code <= -900) {
        //   // token错误统一处理，重新登录后重试请求
        //   UserManager.login().then(() => {
        //     post(url, payload).then((res) => {
        //       resolve(res.data.msg)
        //     }).catch(reason => {
        //       reject(reason)
        //     })
        //   });
        // }
        else {
          reject(res.data);
        }
      },
      fail: function (error) {
        reject(error);
      }
    })
  })
}
function post(url, payload = {}) {
  // 拼接token
  if (!payload.token) {
    payload = {
      ...payload,
      token: TokenManager.getToken()
      // token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJ4Z2tqIiwidXNlcl9pZCI6Ijg4ODI2MyIsImV4cCI6MTU4NjE1MjE0NzAxNCwicm9sZV9pZCI6MCwiZGF0YSI6eyJ1c2VyX2lkIjoiODg4MjYzIiwicm9sZV9pZCI6MH19.lXTrbqs8wdJDxLVjwkfXzVqoD37QqoDYqjDbjKYLj0A"
    }
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: baseURL + url,
      method: "POST",
      data: payload,
      header: {
        'content-type': 'application/json'
      },
      success: function (res) {
        if (res.data.res_code == 1) {
          if(res.data.data){
            resolve(res.data);
          }else{
            resolve(res.data.msg);
          }
         
        }
        // else if (res.data.res_code <= -900) {
        //   // token错误统一处理，重新登录后重试请求
        //   UserManager.login().then(() => {
        //     post(url, payload).then((res) => {
        //       resolve(res.data.msg)
        //     }).catch(reason => {
        //       reject(reason)
        //     })
        //   });
        // }
        else {
          reject(res.data.msg);
        }
      },
      fail: function (error) {
        reject(error);
      }
    })
  })
}
function post2(url, payload = {}) {
  // 拼接token
  if (!payload.token) {
    payload = {
      ...payload,
      token: TokenManager.getToken()
      // token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJ4Z2tqIiwidXNlcl9pZCI6Ijg4ODI2MyIsImV4cCI6MTU4NjE1MjE0NzAxNCwicm9sZV9pZCI6MCwiZGF0YSI6eyJ1c2VyX2lkIjoiODg4MjYzIiwicm9sZV9pZCI6MH19.lXTrbqs8wdJDxLVjwkfXzVqoD37QqoDYqjDbjKYLj0A"
    }
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: baseURL + url,
      method: "POST",
      data: payload,
      header: {
        'content-type': 'application/json'
      },
      success: function (res) {
        if (res.data.res_code == 1) {
          resolve(res.data);
        }
        else {
          reject(res.data);
        }
      },
      fail: function (error) {
        reject(error);
      }
    })
  })
}