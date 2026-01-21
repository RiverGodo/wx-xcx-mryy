// components/examSimpleQuestion/examSimpleQuestion.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    question: {
      type: Object,
    },
    parent: Object,
    currentGroupIndex: Number,
    groupIndex: Number,
    isShowResource: Boolean
  },

  /**
   * 组件的初始数据
   */
  data: {
  },

  /**
   * 组件的方法列表
   */
  methods: {
    singleSelect: function (e) {
      this.triggerEvent('singleSelectEvent', e.detail)
    },
    mulSelect: function (e) {
      this.triggerEvent('mulSelectEvent', e.detail)
    },
    inputAnswer: function (e) {
      this.triggerEvent('inputEvent', e.detail)
    },
    playVideo: function (e) {
      this.triggerEvent('playVideo', e.detail)
    }
  }
})
