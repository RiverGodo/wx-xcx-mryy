import ClickManager from '../../utils/clickManager.js';
import UserManager from '../../utils/userManager.js';
import ShareHelper from '../../utils/shareHelper.js';
import SystemManager from '../../utils/systemManager.js';
import * as api from '../../api/api.js';

Page({
  data: {
    isShowSelector: false,
    showInputNewWordWindow: false,
    isLoading: false,

    wordGroups: [],
    wordCount: 0,
    
    newWord: '',
    newWordLocation: '',
    scrollHeight: 0
  },
  onLoad: function (options) {
    this.queryNewWrodList();
  },
  onReady: function () {
    let query = wx.createSelectorQuery();
    query.select('.scroll').boundingClientRect((rect) => {
      this.setData({
        scrollHeight: SystemManager.getSystemInfo().windowHeight - rect.top
      })
    }).exec();
  },
  onShow() {
  },
  onShow: function () {
    ClickManager.release();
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
  onPageScroll: function () {
  },

  queryNewWrodList() {
    wx.showLoading({
      title: "加载中..."
    })

    api.getNewWordNote().then((res) => {
      this.wordConverter(res)
      wx.hideLoading();
    }).catch(error => {
      wx.hideLoading();
    })
  },
  wordConverter(words) {
    let wordGroups = [];
    for (let word of words) {
      let key = word.head_char;
      word.isChecked = false;

      let groupExist = false;
      for (let group of wordGroups) {
        if (group.key == key) {
          groupExist = true;
          group.children.push(
            word
          )
        }
      }

      if (!groupExist) {
        wordGroups.unshift({
          key,
          children: [word]
        })
      }
    }

    this.setData({ wordGroups, wordCount: words.length })
  },

  edit() {
    this.setData({
      isShowSelector: !this.data.isShowSelector
    })
  },
  // 选中一个
  handleSelectOne(e) {
    var wordGroup = this.data.wordGroups.find(word => word.key == e.currentTarget.dataset.item.head_char);
    var word = wordGroup && wordGroup.children.find(child => child.new_word_id == e.currentTarget.dataset.item.new_word_id);
    word.isChecked = !word.isChecked;
    this.setData({
      wordGroups: this.data.wordGroups
    })
  },
  // 全部选中
  handleSelectAll() {
    this.data.wordGroups.map(parent => {
      parent.children.map(child => {
        child.isChecked = true;
      })
    })
    this.setData({
      wordGroups: this.data.wordGroups
    })
  },
  // 全部取消选中
  handleCancel() {
    this.data.wordGroups.map(parent => {
      parent.children.map(child => {
        child.isChecked = false;
      })
    })
    this.setData({
      wordGroups: this.data.wordGroups,
      isShowSelector: false
    })
  },
  handleDelete() {
    let that = this;
    // 已选生词本的new_word_id数组
    let child_checked = [];

    this.data.wordGroups.map(parent => {
      var child = parent.children.filter(child => child.isChecked)
      child && child.length > 0 && child.map(child_item => {
        child_checked.push(child_item.new_word_id)
      })
    })

    api.removeNewWord({
      new_word_id_arr: child_checked
    }).then(res => {
      wx.showToast({
        title: '删除成功',
        icon: 'success',
        duration: 2000
      })
      that.setData({
        isShowSelector: false
      })
      this.queryNewWrodList();
    }).catch(error => {
    })
  },

  // 添加生词本
  add() {
    this.setData({
      showInputNewWordWindow: !this.data.showInputNewWordWindow
    })
  },
  closeFooter() {
    this.setData({
      showInputNewWordWindow: false
    })
  },
  // 输入新单词
  inputNewWord(e) {
    this.setData({
      newWord: e.detail.value
    })
  },
  // 提交新单词
  submitNewWord() {
    this.setData({
      isLoading: true
    })
    api.addNewWord({ word: this.data.newWord })
      .then(res => {
        wx.showToast({
          title: '添加成功',
          icon: 'success',
          duration: 2000
        })
        this.setData({
          newWord: ''
        })
        this.queryNewWrodList();
        this.setData({
          isLoading: false
        })
      })
      .catch(error => {
        wx.showToast({
          title: error,
          icon: 'success',
          duration: 2000
        })
        this.setData({
          isLoading: false
        })
      })
  },
  handleGroupEvent(e) {
    this.setData({
      newWordLocation: e.currentTarget.dataset.item.key
    })
  }
})