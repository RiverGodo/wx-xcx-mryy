import * as api from '../../api/api.js';
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import SystemManager from '../../utils/systemManager.js';
const app = getApp();
Page({
  data: {
    autoplay: false,
    isShowExpandBtn: true,
    isShowExpandCommentBtn: true,
    isShowAudio: false,
    package_id: 0,
    product_id: 0,
    product_name: '',
    product_short_desc: '',
    cover_img: '',
    product_desc: '',
    exercise_id: 0,
    from: '',
    do_exercise_count: 0,
    type: 0,
    open_time: '2017-11-11',
    price: '0',
    create_time: '2017-11-11',
    read_count: 0,
    comment_count: 0,
    is_pre_buy: 0,
    exercise_type:-1,
    isExercise:0,
    is_scheme:false, 
    comments: [],
    online_resource_ex: [],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    let autoplay = SystemManager.getIsConnected() ? SystemManager.getNetworkType() == 'wifi' ? true : true : true;
    this.setData({
      product_id: options.product_id,
      package_id: options.package_id,
      is_scheme: options.is_scheme?true:false,//是否是方案进来的，方案进来的可直接学习，不必购买
      autoplay,
    })
  },
  onReady: function () {
    this.videoContext = wx.createVideoContext('myVideo')
  },
  onShow: function () {
    app.isFinishInitData(() => {
      ClickManager.release();
      this.init();
    })
  
  },
  onHide: function () {
    this.setData({
      isShowAudio: false
    })
  },
  onUnload: function () {
    this.setData({
      isShowAudio: false
    })
  },
  onPullDownRefresh: function () {
  },
  onReachBottom: function () {
  },
  onShareAppMessage(options) {
    return ShareHelper.costomShare(
      this.data.product_name,
      this.data.cover_img,
      '/pages/columnDetail/columnDetail?product_id=' + this.data.product_id + '&package_id=' + this.data.packageid);
  },
  onPageScroll: function () {
  },

  // 初始化
  init() {
    wx.showLoading({
      title: "加载中..."
    })
    this.setData({
      isShowAudio: true
    })
    api.getProductDetail({
      product_id: this.data.product_id
    }).then((res) => {
      // res.detail = res.detail.replace(/<img/g, '<img style="width: 100%"')
      res.detail = res.detail.replace(/<img/g, '<img class="image"')
      this.setData({
        // isShowExpandCommentBtn: res.exercise_id != 0 ? true : false,
        ...res
      })
      wx.setNavigationBarTitle({
        title: res.product_name
      })

      if (res.is_buy == 0 && res.is_try_view != 1&&!this.data.is_scheme) {
        this.videoContext.pause();
        wx.redirectTo({
          url: '../buyProduct/buyProduct?product_id=' + this.data.product_id + '&package_id=' + this.data.package_id
        })
      }
      wx.hideLoading()

      // if (!this.data.autoplay && this.data.type == 2) {
      //   wx.showModal({
      //     title: '提示',
      //     content: '当前正在使用2G/3G/4G环境，是否继续播放？',
      //     success: (res) => {
      //       if (res.confirm) {
      //         this.videoContext.play();
      //       } else if (res.cancel) {
      //       }
      //     }
      //   })
      // }
    }).catch(err=>{
      wx.hideLoading()
      wx.showToast({
        title: err,
        icon: 'none',
        duration: 1000
      })
    })
    api.getCommentList({
      product_id: this.data.product_id
    }).then((res) => {
      this.setData({
        comments: res.comments
      })
    })
  },
  hanldeExpand() {
    this.setData({
      isShowExpandBtn: !this.data.isShowExpandBtn
    })
  },
  hanldeCommentExpand() {
    this.setData({
      isShowExpandCommentBtn: !this.data.isShowExpandCommentBtn
    })
  },
  startLearning: function () {
    this.videoContext.pause();
    ClickManager.freeze(() => {
      // 此处通过判断测试类型，跳转不同的页面 exercise_type 3 为分级营
      if(this.data.exercise_type == 3){
        // 检测是否做过分级营测试 isExercise 是否测试(0 没测过 1测过)
        if(this.data.isExercise == 1){
          //跳转到结果 
          wx.navigateTo({
            url: `/pages/presentation/presentation?exercise_id=${this.data.exercise_id}`
          })
        }else{
          wx.navigateTo({
            url: '../exam/exam?product_id=' + this.data.product_id + '&package_id=' + this.data.package_id + '&exercise_id=' + this.data.exercise_id
          })
        }
      }
      else if(this.data.exercise_type == 5){
        wx.navigateTo({
          url: `/pages/adaptiveExam/adaptiveExam?exercise_id=${this.data.exercise_id}`
        })
      }
      else{
        wx.navigateTo({
          url: '../exam/exam?product_id=' + this.data.product_id + '&package_id=' + this.data.package_id + '&exercise_id=' + this.data.exercise_id
        })
      }
      
    })
  },
  handleWriteComment() {
    this.videoContext.pause();
    ClickManager.freeze(() => {
      wx.navigateTo({
        url: '../comment/comment?product_id=' + this.data.product_id + "&name=" + this.data.product_name
      })
    })
  },
  bindtimeupdate(event) {
    let current = event.detail.currentTime;
    for (let seek of this.data.online_resource_ex) {
      seek.isCurrent = false;
    }
    for (let seekIndex in this.data.online_resource_ex) {
      if (current > this.data.online_resource_ex[this.data.online_resource_ex.length - 1 - seekIndex].seek) {
        this.data.online_resource_ex[this.data.online_resource_ex.length - 1 - seekIndex].isCurrent = true;
        break;
      }
    }
    this.setData({
      online_resource_ex: this.data.online_resource_ex
    })
  },
  goseek(event) {
    let seek = event.currentTarget.dataset.item.seek;
    this.videoContext.seek(seek);
  },
  formSubmit(event) {
    let formid = event.detail.formId
    console.log(formid)

    api.preBuy({
      product_id: this.data.product_id,
      form_id: formid
    }).then((res) => {
      wx.showToast({
        title: '预约成功',
        icon: 'success',
        duration: 1000
      })
      this.setData({
        is_pre_buy: 1
      })
    })
  }
})
