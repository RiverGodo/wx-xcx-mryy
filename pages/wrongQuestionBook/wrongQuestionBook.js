import * as api from '../../api/api.js';
import * as DateHelper from '../../utils/dateHelper.js';
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isShowSelectPanel: false,
    categoryGroups: [],
    currentSelectCategory: {
      category_id: 0,
      category_name: "全部",
    }
  },

  onLoad: function (options) {
  },
  onReady: function () {
  },
  onShow() {
    ClickManager.release();
    wx.showLoading({
      title: "加载中..."
    })
    api.getWrongNote().then((res) => {
      this.wrongNotesConvert(res.wrongs, res.categorys);
      this.setData({
        currentSelectCategory: this.data.categoryGroups[0]
      })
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
  onShareAppMessage: function () {
    return ShareHelper.commonShare;
  },

  wrongNotesConvert(wrongs, categorys) {
    let categoryGroups = []
    categoryGroups.push({
      category_id: 0,
      category_name: "全部",
      questions: wrongs,
    });

    for (let category of categorys) {
      let questions = [];
      for (let question of wrongs) {
        if (question.category_id == category.category_id) {
          questions.push(question);
        }
      }
      categoryGroups.push({
        category_id: category.category_id,
        category_name: category.category_name,
        questions: questions,
      });
    }
    this.setData({ categoryGroups })
    wx.hideLoading()
  },
  selectCategoty() {
    this.setData({
      isShowSelectPanel: !this.data.isShowSelectPanel
    })
  },
  selectChange(e) {
    this.setData({
      currentSelectCategory: e.currentTarget.dataset.category,
      isShowSelectPanel: !this.data.isShowSelectPanel
    })
  },
  remove(e) {
    api.getWrongNote().then((res) => {
      this.wrongNotesConvert(res.wrongs, res.categorys);
      let currentid = this.data.currentSelectCategory.category_id;
      let currentSelectCategory = this.data.categoryGroups.find(item => {
        return item.category_id == currentid;
      })

      this.setData({
        currentSelectCategory: currentSelectCategory
      })
    })
  }
})