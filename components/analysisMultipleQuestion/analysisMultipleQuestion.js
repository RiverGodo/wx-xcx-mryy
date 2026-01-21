// components/examMultipleQuestion/examMultipleQuestion.js
import SystemManager from '../../utils/systemManager.js';

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    exerciseName: String,
    currentGroupIndex: {
      type: Number,
      observer: function (newVal, oldVal) {
        if (newVal == this.data.groupIndex) {
          this.setData({
            isShowResource: true
          })
        } else {
          this.setData({
            isShowResource: false
          })
        }
      }
    },
    groupIndex: Number,
    question: {
      type: Object,
      observer: function (newVal, oldVal) {
        let newTitle = newVal.content;
        newTitle = newTitle.replace(/<img/g, '<img style="width: 100%"')
        this.setData({
          newTitle
        })
        
        let hasResource = newVal.question_resource_url ? true : false;
        let hasContent = newVal.content ? true : false;
        let articleScrollHeight = 0;
        if (hasContent) {
          articleScrollHeight = 450 * SystemManager.getPerRpxToPx();
        } else if (hasResource) {
          articleScrollHeight = 240 * SystemManager.getPerRpxToPx();
        } else {
          articleScrollHeight = 0;
        }

        this.setData({
          hasResource,
          hasContent,
          articleScrollHeight
        })
      }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    newTitle: "",
    hasResource: false,
    hasContent: false,
    isShowResource: false,
    articleScrollHeight: 0,
    currentQuestionIndex: 0,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    questionTouchStart: function (event) {
      this.startX = event.changedTouches[0].pageX
    },
    questionTouchMove: function (event) {

    },
    questionTouchEnd: function (event) {
      if (this.canTouchMove == false) {
        return;
      }
      // 下一组
      if (this.startX - event.changedTouches[0].pageX > 50) {
        if (event.currentTarget.dataset.currentIndex == this.data.question.sub_questions.length - 1) {
          this.triggerEvent('moveNext', {})
        }
      }

      // 上一组
      if (event.changedTouches[0].pageX - this.startX > 50) {
        if (event.currentTarget.dataset.currentIndex == 0) {
          this.triggerEvent('moveLast', {})
        }
      }
    },
    currentQuestionChange: function (event) {
      this.data.question.currentQuestionIndex = event.detail.current;
      this.setData({
        currentQuestionIndex: event.detail.current
      })
      let eventDetail = {
        currentIndex: event.detail.current,
        currentNum: this.data.question.sub_questions[event.detail.current].num,
        categoryName: this.data.question.sub_questions[event.detail.current].category_name
      }
      this.triggerEvent('currentQuestionNumChanged', eventDetail)
    },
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
