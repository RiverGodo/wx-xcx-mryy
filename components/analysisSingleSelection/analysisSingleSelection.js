// components/singleSelection/singleSelection.js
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
        console.log(newVal)
        console.log("99999999")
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

        if (typeof newVal.options === 'string') {
          let answer = JSON.parse(newVal.answer);
          let my_answer = newVal.my_answer;

          let answer_str = "";
          console.log(answer)
         
          for (let ans of answer) {
            answer_str = answer_str + ans + '，';
          }
          console.log(my_answer)
          console.log("121212144444")
          let my_answer_str = "";
          if (my_answer) {
            for (let my_ans of my_answer) {
              my_answer_str = my_answer_str + my_ans + '。';
            }
          } else {
            my_answer_str = "未选择。"
          }

          let my_answer_result_str = "";
          if (newVal.answer_state == 1) {
            my_answer_result_str = "正确"
          } else {
            my_answer_result_str = "错误"
          }

          let options = JSON.parse(newVal.options).map(item => {
            if (item.option.indexOf("<img") > -1) {
              item.isImg = true;
              let srcReg = /src=[\'\"]?([^\'\"]*)[\'\"]?/i;
              let src = item.option.match(srcReg);
              item.src = src[0].substring(5, src[0].length - 1);
            }

            let isRight = answer.find(item2 => {
              return item2 == item.index;
            })
            let isMine = false;
            if (my_answer) {
              isMine = my_answer.find(item3 => {
                return item3 == item.index;
              })
            }
            if (isRight) {
              item.state = 1;
            } else if (isMine) {
              item.state = 2;
            } else {
              item.state = 3;
            }

            return item
          });
          this.setData({
            options,
            my_answer_str,
            answer_str,
            my_answer_result_str,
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
    newTitle: '',
    my_answer_str: '',
    answer_str: '',
    my_answer_result_str: '',
    options: []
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
