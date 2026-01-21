// components/fillingBlank/fillingBlank.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    question: {
      type: Object,
      observer: function (newVal, oldVal) {
        let newTitle = newVal.title;
        let reg = /<u>[^<]+<\/u>/g
        let arr = newTitle.match(reg);
        for (let index in arr) {
          newTitle = newTitle.replace(arr[index], "<span>____</span>")
        }
        newTitle = newTitle.replace(/<img/g, '<img style="width: 100%"')
        this.setData({
          newTitle
        })
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    newTitle:""
  },

  /**
   * 组件的方法列表
   */
  methods: {
    handleInput: function (e) {
      var eventDetail = {
        my_answers: e.detail.value,
        question_id: this.data.question.question_id
      }

      this.triggerEvent('inputEvent', eventDetail)
    }
  }
})
