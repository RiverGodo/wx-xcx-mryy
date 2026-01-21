// pages/wrongDetail/wrongDetail.js
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import * as api from '../../api/api.js';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    question: {},
    current_category_name: '',
    current_question_num: 0,
    question_total_count: 0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.question_id = options.question_id;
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
    ClickManager.release();

    wx.showLoading({
      title: "加载中..."
    })

    api.getQuestionDetail({ question_id: this.question_id }).then(res => {
      res.currentQuestionIndex = 0;
      this.setData({
        question: res
      })

      if (res.group_type == 2) {
        this.setData({
          current_category_name: res.sub_questions[0].category_name,
          current_question_num: res.sub_questions[0].num,
          question_total_count: res.sub_questions.length
        })
      }

      wx.hideLoading()
    })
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
    return ShareHelper.commonShare;
  },

  // 组内题目切换
  currentQuestionNumChanged(e) {
    // 修改组内当前题目序号
    this.data.question.currentQuestionIndex = e.detail.currentIndex;
    this.setData({
      question: this.data.question,
      current_question_num: e.detail.currentNum,
      current_category_name: e.detail.categoryName,
    })
  },
})