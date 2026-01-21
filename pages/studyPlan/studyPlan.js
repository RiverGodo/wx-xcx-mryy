// pages/studyPlan/studyPlan.js
import ClickManager from '../../utils/clickManager.js';
import * as api from '../../api/api.js';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    scheme_list: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {
    ClickManager.release();
    this.getUserSchemeLists()
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  //获取用户方案列表
  getUserSchemeLists() {
    wx.showLoading({
      title: "加载中..."
    })
    api.getUserSchemeList().then(res => {
      wx.hideLoading();
      this.setData({
        scheme_list: res.list
      })
    }).catch((e) => {
      wx.hideLoading();
    })
  },
  getStudy(e) {
    let index = e.currentTarget.dataset.index
    let scheme = this.data.scheme_list
    if(index===scheme.length-1){
      //如果点击最新的一条直接返回页面
      wx.switchTab({
        url: `../study/study`
      })
      return false;
    }
    let scheme_user_id = e.currentTarget.dataset.id
    let scheme_id = e.currentTarget.dataset.scheme
    let history_report={
      history_scheme_id:index>0?scheme[index].scheme_id:0,
      history_scheme_user_id:index>0?scheme[index].id:0,
      history_evaluation_user_id:index>0?0:scheme[0].evaluation_user_id,
    }
    history_report=JSON.stringify(history_report)
    wx.navigateTo({
      url: `../historystudy/historystudy?scheme_user_id=${scheme_user_id}&stage_count=${index+1}&scheme_id=${scheme_id}&history_report=${history_report}`
    })
  }
})