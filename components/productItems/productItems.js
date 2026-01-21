// components/productItems/productItems.js
import ClickManager from '../../utils/clickManager.js'
var app = getApp()
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    item: Object,
    isShowTag: Boolean,
    canClick: Boolean,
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
        console.log('../column/column?package_id=' + that.data.item.package_id)
        if (that.data.redirectTo == 1) {
          wx.redirectTo({
            url: '../column/column?package_id=' + that.data.item.package_id
          })
        } else {
          wx.navigateTo({
            url: '../column/column?package_id=' + that.data.item.package_id
          })
        }
      })
    },
    tapItem: function () {
      if (!this.data.canClick) {
        // wx.showToast({
        //   title: '请先获取专栏',
        //   icon: 'none',
        //   duration: 2000
        // })
        if (this.data.item.is_try_view == 1){
          var myEventDetail = { item: this.data.item} // detail对象，提供给事件监听函数
          var myEventOption = {} // 触发事件的选项
          this.triggerEvent('tryview', myEventDetail, myEventOption)
        }else{
          var myEventDetail = {} // detail对象，提供给事件监听函数
          var myEventOption = {} // 触发事件的选项
          this.triggerEvent('trybuy', myEventDetail, myEventOption)
        }
        return;
      }
      ClickManager.freeze(() => {
        if (this.data.item.is_try_view == 1) {
          console.log('../product/product?product_id=' + this.data.item.product_id + '&package_id=' + this.data.item.package_id)
          wx.navigateTo({
            url: '../product/product?product_id=' + this.data.item.product_id + '&package_id=' + this.data.item.package_id
          })
        }
        else {
          if (this.data.item.is_buy == 0) {
            if (this.data.item.packages && this.data.item.packages.length == 1) {
              wx.navigateTo({
                url: '../column/column?package_id=' + this.data.item.packages[0].package_id
              })
            } else {
              wx.navigateTo({
                url: '../buyProduct/buyProduct?product_id=' + this.data.item.product_id + '&package_id=' + this.data.item.package_id
              })
            }
          } else {
            wx.navigateTo({
              url: '../product/product?product_id=' + this.data.item.product_id + '&package_id=' + this.data.item.package_id
            })
          }
        }
      })
    }
  }
})
