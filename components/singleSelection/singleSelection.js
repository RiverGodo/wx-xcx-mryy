// components/singleSelection/singleSelection.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    question: {
      type: Object,
      observer: function (newVal, oldVal) {
        // 处理题干 U标签和默认图片100%样式
        let newTitle = newVal.title;
        let reg = /<u>[^<]+<\/u>/g
        let arr = newTitle.match(reg);
        for (let index in arr) {
          newTitle = newTitle.replace(arr[index], "<span>____</span>")
        }
        newTitle = newTitle.replace(/<img/g, '<img class="image"')
        newTitle = newTitle.replace(/<p>/ig, '<p class="p_class">')
        this.setData({
          newTitle
        })

        // 处理选项中的图片
        if (typeof newVal.options === 'string') {
          let options = JSON.parse(newVal.options).map(item => {
            if (item.option.indexOf("<img") > -1) {
              item.isImg = true;
              let srcReg = /src=[\'\"]?([^\'\"]*)[\'\"]?/i;
              let src = item.option.match(srcReg);
              item.src = src[0].substring(5, src[0].length-1);
            }
            item.isSelected = false;
            return item
          });
          this.setData({
            options
          })
        } else {
          this.setData({
            options: newVal.options
          })
        }
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    newTitle: "",
    options: []
  },

  /**
   * 组件的方法列表
   */
  methods: {
    handleSelect: function (e) {
      let currentOption = e.currentTarget.dataset.option;
      this.data.options.map(option => {
        if (option.index == currentOption.index) {
          option.isSelected = true;
        } else {
          option.isSelected = false;
        }
      })

      let answers = []
      this.data.options.map(option => {
        if (option.isSelected) {
          answers.push(option.index)
        }
      })
      this.setData({
        options: this.data.options,
      })
      var eventDetail = {
        options: this.data.options,
        my_answers: answers,
        question_id: this.data.question.question_id
      }
      this.triggerEvent('singleSelectEvent', eventDetail)
    }
  }
})
