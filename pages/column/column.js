import * as api from '../../api/api.js';
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import SystemManager from '../../utils/systemManager.js';
import {dateFormat} from "../../utils/formate.js"

const app = getApp();
Page({
  /**
   * 页面的初始数据
   */
  data: {
    isShowExpandBtn: true,
    package_id: 1,
    name: "",
    short_desc: "",
    icon_url: "",
    cover_img: "",
    detail: "",
    price: 0,
    original_price: 0,
    product_count: 0,
    buy_count: 0,
    products: [],
    is_android:true,
    showModal: false,
    showModal2: false,
    tryviewItem: {},
    btnContent:'',
    is_subscribe : 0,
    is_show_pre:false, // 展示预约还是订阅
    is_show_subscribe_modal:false,
    canBuy:true
  },
  onLoad: function (options) {
    this.setData({
      is_android: SystemManager.getSystemInfo().platform ==="ios"?false:true,
      package_id: options.package_id,
      is_subscribe:options.is_subscribe
    })
    this.handleTalkingdata(+options.package_id)
  },
  onReady: function () {
  },
  onShow: function () {
    app.isFinishInitData(() => {
      ClickManager.release();
      this.init();
    })
  },
  onHide: function () {
  },
  onUnload: function () {
  },
  onPullDownRefresh: function () {
  },
  onReachBottom: function () {
  },
  onShareAppMessage(options) {
    return ShareHelper.costomShare(
      this.data.name,
      this.data.cover_img,
      '/pages/column/column?package_id=' + this.data.package_id);
  },
  onPageScroll: function () {
  },

  gotryview() {
    wx.navigateTo({
      url: '../product/product?product_id=' + this.data.tryviewItem.product_id + '&package_id=' + this.data.tryviewItem.package_id
    })
    this.close_modal()
  },

  ontrybuy(event) {
    this.setData({
      showModal2: true
    })
  },

  ontryview(event) {
    this.setData({
      tryviewItem: event.detail.item,
      showModal: true
    })
  },

  close_modal() {
    this.setData({
      showModal: false,
      showModal2: false,
      is_show_subscribe_modal:false
    })
  },

  // 初始化
  init() {
    wx.showLoading({
      title: "加载中..."
    })

    api.getChannelDetail({
      package_id: this.data.package_id
    }).then((res) => {
      // 添加进入特训营埋点统计

      // res.detail = res.detail.replace(/<img/g, '<img style="width: 100%"')
      res.detail = res.detail.replace(/<img/g, '<img class="image"')
      let currentTimeStamp = new Date().getTime()
      let campCloseTimeStamp = new Date(res.camp_close_time).getTime()
      let campOpenTimeStamp = new Date(res.camp_open_time).getTime()
      let onSaleTimeStamp= new Date(res.on_sale_time).getTime()
      res.on_sale_time = dateFormat(res.on_sale_time,'YYYY-MM-DD')
      let btnContent=""
      
      if(currentTimeStamp < onSaleTimeStamp){
        // console.log("预约")
        // console.log(typeof this.data.is_subscribe)
        // 判断是否已经被订阅
        this.setData({
          is_subscribe:res.is_pre+'',
          is_show_pre:true
        })
        // 未预约
        if(this.data.is_subscribe === '0'){
          btnContent = "预约专栏"
        }
        if(this.data.is_subscribe === '1'){
          btnContent = "已预约"
        }
        
      }
      else if(currentTimeStamp > campOpenTimeStamp && currentTimeStamp < campCloseTimeStamp){
        btnContent = "购买专栏"
        console.log("已开营")
      }
      else if(currentTimeStamp >= campCloseTimeStamp){
        btnContent = "已结营"
        console.log("已结营")
      }else{
        btnContent = "购买专栏"
      }
      this.setData({
        ...res
      })
      this.setData({
        btnContent:btnContent
      })
      wx.setNavigationBarTitle({
        title: res.name
      })
      wx.hideLoading();
    })
  },
  // 展开
  hanldeExpand() {
    this.setData({
      isShowExpandBtn: !this.data.isShowExpandBtn
    })
  },
  // 订阅
  subscribeTap() {
    api.subscriptionPackage({ package_id: this.data.package_id }).then(res => {
      this.setData({
        is_buy: 1
      })
      wx.showToast({
        title: '订阅成功',
        icon: 'success',
        duration: 2000
      })
    }).catch(() => {
      wx.showToast({
        title: '订阅失败',
        duration: 2000
      })
    })
  },
  handleCloseSubscribeModal(){
    this.setData({
      is_show_subscribe_modal:false
    })
  },
  // 购买
  buy(e) {
    var that = this;
    this.close_modal()
    let dataset = e.target.dataset
    // 已预约
    if(dataset.type === "已预约" || dataset.type ==='已结营'){
      return
    } 
    // 添加预约
    if(dataset.type === "预约专栏"){
      
      api.subscribeCamp({package_id:that.data.package_id}).then(res => {
        if(res.res_code == 1){
          // 预约成功，修改按钮文字
          // 显示弹框
          that.setData({
            btnContent:"已预约",
            is_show_subscribe_modal:true
          })
          wx.requestSubscribeMessage({
            tmplIds: ['VNGZOJIPvUu7npWsXN2Ci-KKa3DKvOR-e-w3otvIezc'],
            success (res) { 
              console.log(res)
            }
          })

        }else{
          wx.showToast({
            title: '预约失败',
            duration: 2000
          })
        }
      })
      
      return
    }
    if (that.data.price != 0) {
      if(!that.data.canBuy){
        return
      }
      this.handleTalkingdata(+that.data.package_id,`点击购买${that.data.name}`)
      that.setData({
        canBuy:false
      })
      api.getSign({ related_id: that.data.package_id, type: 1 }).then(res => {
        
        wx.requestPayment({
          'timeStamp': res.timeStamp,
          'nonceStr': res.nonceStr,
          'package': res.package,
          'signType': res.signType,
          'paySign': res.paySign,
          'success': function (success_res) {
            api.getOrder({ order_id: res.order_id }).then(res => {

            })
            that.handleTalkingdata(+that.data.package_id,`成功交易${that.data.name}`)
            wx.showToast({
              title: '购买成功',
              icon: 'success',
              duration: 2000
            })
            that.setData({
              is_buy: 1,
              canBuy:true
            })
          },
          'fail': function (fail_res) {
            console.log(fail_res)
            let reason = ""
            if(fail_res.errMsg === "requestPayment:fail cancel"){
              reason = "取消支付"
            }else{
              reason = "支付错误"
            }
            that.setData({
              canBuy:true
            })

            wx.showToast({
              title: reason,
              icon: 'none',
              duration: 2000
            })
          }
        })
      }).catch(e => {
        that.setData({
          canBuy:true
        })
      });
    } else {
      api.buyFree({ related_id: that.data.package_id, type: 1 }).then(res => {
        wx.showToast({
          title: '获取成功',
          icon: 'success',
          duration: 2000
        })
        that.setData({
          is_buy: 1
        })
      });
    }
  },
  handleTalkingdata(package_id,label){
    let id=label
    switch (package_id) {
      case 81:
        id = label ? label : "进入2020高考英语特训营页面"
        app.td_app_sdk.event({
          id: id,
          label: id
        });  
        break;
      case 86:
        id = label ? label : "进入2020高考数学特训营页面"
        app.td_app_sdk.event({
          id: id,
          label: id
        });  
        break;
    
      default:
        break;
    }  
  }
})