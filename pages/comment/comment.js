import ClickManager from '../../utils/clickManager.js';
import * as api from '../../api/api.js';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    content: '',
    textNum: 0,
    maxNum: 200,
    product_id: '',
    name: '',

    isLoading: false
  },
  onLoad(options) {
    this.setData({
      product_id: options.product_id,
      name: options.name
    })
  },
  onShow() {
    ClickManager.release();
  },

  handleGetText(e) {
    this.setData({
      textNum: e.detail.cursor,
      content: e.detail.value
    })
  },

  // 评论
  handleSubmit() {
    this.setData({
      isLoading: true
    })
    // console.log(this.data.content.split('').every(item => item == ' '))
    if (this.data.content.split('').every(item => item == ' ')) {
      wx.showToast({
        title: "评论不能为空！",
        icon: 'fail',
        duration: 1000,
        mask: true
      })
      this.setData({
        isLoading: false
      })
      return ;
    } 

    api.addComment({
      product_id: this.data.product_id,
      comment: this.data.content
    }).then(res => {
      wx.showToast({
        title: '评论成功!',
        icon: 'succes',
        duration: 1000,
        mask: true
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1000)
      this.setData({
        isLoading: false
      })
    }, error => {
      wx.showToast({
        title: error,
        icon: 'fail',
        duration: 1000,
        mask: true
      })
      this.setData({
        isLoading: false
      })
    })
  }
})