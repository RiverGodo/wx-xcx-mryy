// components/examStatistics/examStatistics.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    exam: {
      type: Object
    }
  },

  /**
   * 组件的初始数据
   */
  data: {

  },

  ready() {

  },

  /**
   * 组件的方法列表
   */
  methods: {
    submitTap: function () {
      this.triggerEvent('submit')
    }
  }
})
