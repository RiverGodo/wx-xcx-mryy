// pages/member/member.js
import * as api from '../../api/api.js';
import { dateFormat } from '../../utils/formate'
const app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo:{},
    showModal:true,
    couponList:[],
    memberInfo:{}
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.showLoading({
      title: '加载中',
    })
    app.checkLogin().then(()=>{
      this.setData({
        userInfo:app.globalData.userInfo
      })
      api.getMemberInfo({user_id:this.data.userInfo.user_id}).then(res => {
        res.data.member_info.end_time = dateFormat(res.data.member_info.end_time, 'YYYY-MM-DD')
        this.setData({
          memberInfo:res.data.member_info
        })
        api.getMCoupons({member_type_id:this.data.memberInfo.member_type_id,user_id:this.data.userInfo.user_id}).then( res =>{
          wx.hideLoading()
          this.setData({
            couponList:res.data.coupon_list
          })
        })
      })
      
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },
  handleGoto(){
    wx.navigateTo({
      url: `/pages/myCoupon/myCoupon`
    })
  },
  handleClose(){
    this.setData({
      showModal:false
    })
  },
  handleGetCoupon(e){
    wx.showLoading({
      title: '加载中',
    })
    let id = e.target.dataset.id
    let index = e.target.dataset.index
    let type = e.target.dataset.type
    api.getMCoupon({user_id:this.data.userInfo.user_id,member_type_id:this.data.memberInfo.member_type_id,id:id,type:type}).then(res=>{
      wx.hideLoading()
      if(res.res_code == 1){
        this.setData({
          [`couponList[${index}].state`] : 1
        })
        wx.showToast({
          title: '成功',
          icon: 'success',
          duration: 2000
        })
      }else{
        wx.showToast({
          title: '领取失败',
          icon: 'none',
          duration: 2000
        })
      }
      
    })
  }
})