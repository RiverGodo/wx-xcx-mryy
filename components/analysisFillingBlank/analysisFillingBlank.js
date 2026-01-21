// components/fillingBlank/fillingBlank.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    isShowResource: Boolean,
    parent: Object,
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

        let answer = newVal.answer;
        let my_answer = newVal.my_answer;

        let answer_str = answer;

        let my_answer_str = newVal.my_answer;
        if (my_answer_str) {
        } else {
          my_answer_str = "未选择。"
        }

        let my_answer_result_str = "";
        if (newVal.answer_state == 1) {
          my_answer_result_str = "正确"
        } else {
          my_answer_result_str = "错误"
        }

        this.setData({
          my_answer_str,
          answer_str,
          my_answer_result_str,
        })
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    newTitle: '',
    my_answer_str: '',
    answer_str: '',
    my_answer_result_str: '',
  },

  /**
   * 组件的方法列表
   */
  methods: {
    playVideo: function (event) {
      this.triggerEvent('playVideo', event.currentTarget.dataset.src)
    }
  }
})
