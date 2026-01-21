import TokenManager from './tokenManager.js';

let OSS_HOST_IMAGE = "https://everyday-en.oss-cn-beijing.aliyuncs.com/";
let HOST = "https://api.tl100.com/everyday_en/";

/**
 * 上传图片，商户和头像
 */
function uploadImg(path, dir, doSuccess, doFail, doComplete){
  // 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
  var params = {};
  params.ext = path.substring(path.lastIndexOf('.') + 1);
  params.ext = params.ext.toLowerCase();
  params.fileName = path.substring(path.lastIndexOf('.') - 1, path.lastIndexOf('/') + 1);

  if (params.ext == "png") {
    params.content_type = 'image/png';
  } else if (params.ext == "jpg" || params.ext == "jpeg") {
    params.ext = "jpg";
    params.content_type = 'image/jpeg';
  } else {
    wx.showToast({
      title: '只支持上传图片！',
      icon: 'success',
      duration: 1500
    })
    return;
  }

  params.bucket = "everyday-en";
  params.dir = dir;
 
  //获取签名
  getOssSign(params, function (signInfo) {
    if (signInfo.res_code == 1) {
      console.log(signInfo)
      wx.uploadFile({
        url: OSS_HOST_IMAGE, //仅为示例，非真实的接口地址
        filePath: path,
        name: 'file',
        formData: {
          'key': signInfo.msg.filename,
          'OSSAccessKeyId': signInfo.msg.accessKeyID,
          'policy': signInfo.msg.policyBase64,
          'Signature': signInfo.msg.sign,
          'success_action_status': '200'
        },
        success: function (res) {
          console.log(res)
          if (res.statusCode == 200) {
            var img_url = OSS_HOST_IMAGE + signInfo.msg.filename;
            if (typeof doSuccess == "function") {
              console.log(img_url)
              doSuccess(img_url);
            }
          }
        },
        fail: function () {
          if (typeof doFail == "function") {
            doFail();
          }
        },
        complete: function () {
          if (typeof doComplete == "function") {
            doComplete();
          }
        }
      })
    }else{
      if (typeof doFail == "function") {
        doFail();
        return;
      }
    }
  });
}

/**
 * 获取阿里云oss签名
 */
function getOssSign(params, doSuccess, doFail, doComplete) {
  return wx.request({
    url: HOST + "api/v1.0/ali_oss/get_sign",
    method: 'POST',
    data: {
      token: TokenManager.getToken(),
      content_type: params.content_type,
      bucket: params.bucket,
      dir: params.dir,
      ext: params.ext,
      filename: params.fileName,
      date: new Date(),
      type: "post"
    },
    success: function (res) {
      if (typeof doSuccess == "function") {
        doSuccess(formatResponse(res));
      }
    },
    fail: function () {
      if (typeof doFail == "function") {
        doFail();
      }
    },
    complete: function () {
      if (typeof doComplete == "function") {
        doComplete();
      }
    }
  })
}

//格式化结果
function formatResponse(res) {
  if (res.statusCode == 200) {
    if (res.data.res_code < -900) {
      wx.showToast({
        title: '微信授权过期！',
        icon: 'success',
        duration: 1000
      })
      console.log('微信授权过期！');
    }
    return res.data;
  } else {
    return { res_code: -1, msg: res.statusCode }
  }
}



module.exports = {
  uploadImg: uploadImg,
}