// components/columnItems/columnItems.js
import ClickManager from '../../utils/clickManager.js'
import * as api from '../../api/api.js';
var app = getApp()
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    item: Object,
    redirectTo: {
      type: Number,
      value: 0,
    },
    isAndroid: {
      type: Boolean,
      value: true,
    },
    cssType: {
      type: Number,
      value: 0,
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    show_illegal_video:true
  },
  ready(){
    this.setData({
      show_illegal_video:app.globalData.show_illegal_video
    })
  },

  /**
   * 组件的方法列表
   */
  methods: {
    tapChannel: function () {
      var that = this;
      ClickManager.freeze(function () {
        console.log(that.data.item)
        console.log('../column/column?package_id=' + that.data.item.package_id)
        if (that.data.redirectTo == 1) {
          wx.redirectTo({
            url: '../column/column?package_id=' + that.data.item.package_id + "&is_subscribe=" + that.data.item.is_subscribe
          })
        } else {
          wx.navigateTo({
            url: '../column/column?package_id=' + that.data.item.package_id + "&is_subscribe=" + that.data.item.is_subscribe
          })
        }
      })
    },
    handleSubscribe: function (e) {
      var that = this;

      function subscriptionPackage() {
        api.subscriptionPackage({ package_id: that.data.item.package_id }).then(res => {
          that.setData({
            'item.is_buy': 1
          })
          wx.showToast({
            title: '订阅成功',
            icon: 'success',
            duration: 2000
          })
        }).catch(() => {
          wx.showToast({
            title: '订阅失败',
            icon: 'none',
            duration: 2000
          })
        })
      }

      if (that.data.item.price != 0) {
        api.getSign({ related_id: that.data.item.package_id, type: 1 }).then(res => {
          console.log(res)
          wx.requestPayment({
            'timeStamp': res.timeStamp,
            'nonceStr': res.nonceStr,
            'package': res.package,
            'signType': res.signType,
            'paySign': res.paySign,
            'success': function (success_res) {
              api.getOrder({ order_id: res.order_id }).then(res => {

              })
              subscriptionPackage();
            },
            'fail': function (fail_res) {
              wx.showToast({
                title: '支付失败',
                duration: 2000
              })
            }
          })
        });
      } else {
        subscriptionPackage();
      }
    }
  }
})
