
// pages/study/study.js
import * as api from '../../api/api.js';
const app = getApp();
Page({
  /**
   * 页面的初始数据
   */
  data: {
    stage_count:0,
    scheme_id:0,
    scheme_user_id:0,
    history_report:{}, //历史报告
    is_study: 0, //是否有测评报告 1 有 2没有
    first_in:false // 是否为第一次进入学习页
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
  
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */


  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    app.isFinishInitData(() => {
      this.getUserSchemeLists()
    })
  },
  //获取用户方案列表
  getUserSchemeLists() {
      wx.showLoading({
        title: "加载中..."
      })
      api.getUserSchemeList().then(res => {
        wx.hideLoading();
        let len =res.list.length
        if(len>0){
          let scheme = res.list[len-1]
          let history_report={
            history_scheme_id:len>1?res.list[len-1].scheme_id:0,
            history_scheme_user_id:len>1?res.list[len-1].id:0,
            history_evaluation_user_id:len>1?0:res.list[0].evaluation_user_id,
          }
          this.setData({
            history_report:history_report,
            is_study:1,
            stage_count:len,
            scheme:{
              scheme_id:Number(scheme.scheme_id),//方案id
              scheme_user_id:Number(scheme.id),//方案id
            },
            scheme_id:Number(scheme.scheme_id),//方案id
            scheme_user_id:Number(scheme.id),//用户方案id	
          })
        }else{
          if(!this.data.first_in){
            this.obtainEvalua()
          }
          this.setData({
            first_in:true,
            is_study:2
          })
          // this.setData({
          //   is_study:2
          // })
        }
        wx.hideLoading();
      }).catch((e) => {
        wx.hideLoading();
      })
    },
     //获取测评
     obtainEvalua() {
      wx.navigateTo({
        url: '/pages/examSingle/examSingle'
      })
      
    },
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },

})