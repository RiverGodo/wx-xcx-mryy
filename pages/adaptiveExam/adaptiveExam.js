import ClickManager from '../../utils/clickManager.js';
import SystemManager from '../../utils/systemManager.js';
import * as api from '../../api/api.js';
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    exam_status: 0,//当前显示页面 1去测评 2开始测评 3测评
    timer: 0,
    evaluation_id: 1582,//测评id
    is_first: 0,//是否首次作答 0,1
    theta: [],//根据结果传入，首次可不填
    answers_list: [], //用户选择的答案数组	
    student_score: [],//学生做题，0错 1对，首次可不填	
    question_list: [],//学生做题题号首次可不填
    answer_times:[],//	学生做题时间数组
    currentGroupIndex: 0,//当前组第几题
    questionGroup: [], //所有题的数组
    current_time: 0,//定时器当前时间
    every_time:0,//每道题的时间
    currentGroupBindIndex: 0, //当前题数
    question_total_count: 20, //总题数
    show_model: false,
    showHelp: false,//显示帮助
    //结束
    exam_category_mode: {},
    show_img:true
  },
  onLoad: function (options) {
    this.setData({
      every_time:0,
      evaluation_id: +options.exercise_id,
      is_first: 1,//是否首次作答 0,1
      theta: [],//根据结果传入，首次可不填	
      student_score: [],//学生做题，0错 1对，首次可不填	
      question_list: [],//学生做题题号首次可不填	
      answer_times: [],//学生做题题号首次可不填	
    })
    
  },
  onUnload: function () {
    clearInterval(this.data.timer);
  },
  onReady: function () {
    ClickManager.release(true);
  },
  onShow: function () {
    ClickManager.release(true);
    app.isFinishInitData(() => {
      this.getEvaluationForCheck()
    })
  },
   //加载图片
   imgLoad(){
    this.setData({
      show_img:false
    })
  },
  //提交试卷
  submitTap(e) {
    if (this.data.currentGroupBindIndex == this.data.question_total_count - 1) {
      this.obtainReport()
    } else {
      this.setShowModel(true)
    }
  },
 
  //获取测评报告
  obtainReport() {
    if (this.data.question_list.length <= this.data.currentGroupBindIndex) {
      wx.showToast({
        title: '请选择选项',
        icon: 'none',
        duration: 1000
      })
    }else{
      this.submitEvaluations()
    }
  },
  //显示弹框
  setShowModel(e) {
    this.setData({
      show_model: e.currentTarget ? e.currentTarget.dataset.show : e
    })
  },
  //切换测评页面
  checkTab(e) {
    let status = e.currentTarget.dataset.status
    if(status==3){
       // 开启计时器
        let timer = this.data.timer
        if (!this.data.timer) {
          timer = setInterval(() => {
            this.setData({
              current_time: this.data.current_time + 1,
            })
          }, 1000);
        }
        this.setData({
          timer
        })
    }
    this.setData({
      exam_status: status
    })
  },
  getEvaluationForCheck() {
    wx.showLoading({
      title: "加载中...",
      mask: true
    })
    this.setData({
      exam_status:1,
    })
    ClickManager.freeze(() => {
      api.getAdaptEvaluationQuestionList({
       question_count: this.data.question_total_count, //总题数，未来要删除
       is_first: this.data.is_first,
       theta: this.data.theta,
       evaluation_id: this.data.evaluation_id,
       student_score: this.data.student_score,
       question_list: this.data.question_list
     }).then(res => {
       if(res.object_id){
        wx.reLaunch({
          url: '../adaptiveReport/adaptiveReport?evaluation_user_id=' + res.object_id + '&page_type=1&type=1'
        })
        return
       }
       this.initExam(res);
       wx.hideLoading();
       this.setData({
         showHelp: SystemManager.isShowExamHelper()
       })
       ClickManager.release(true);
     }).catch((e) => {
       ClickManager.release(true);
       wx.hideLoading();
       wx.showToast({
         title: e,
         icon: 'none',
         duration: 1000
       })
     })
    })
   
  },
  getEvaluation() {
    wx.showLoading({
      title: "自适应匹配中",
      mask: true
    })
    ClickManager.freeze(() => {
      api.getAdaptEvaluationQuestionList({
        question_count: this.data.question_total_count, //总题数，未来要删除
       is_first: this.data.is_first,
       theta: this.data.theta,
       evaluation_id: this.data.evaluation_id,
       student_score: this.data.student_score,
       question_list: this.data.question_list
     }).then(res => {
       this.initExam(res);
       wx.hideLoading();
       this.setData({
         showHelp: SystemManager.isShowExamHelper()
       })
       ClickManager.release(true);
     }).catch((e) => {
       ClickManager.release(true);
       wx.hideLoading();
       wx.showToast({
         title: e,
         icon: 'none',
         duration: 1000
       })
     })
    })
   
  },
  //提交测评报告
  submitEvaluations() {
    ClickManager.freeze(() => {
      wx.showLoading({
        title: "提交中..."
      })
      this.timeRecord()
      api.submitAdaptEvaluation({
        type: 1, //类型（1:测评，2:方案题）
        evaluation_id: this.data.evaluation_id,
        scheme_parent_id: 0,
        theta: this.data.theta,
        answer_times:this.data.answer_times,
        answers_list: this.data.answers_list,
        student_score: this.data.student_score,
        question_list: this.data.question_list
      }).then(res => {
        wx.hideLoading();
        wx.reLaunch({
          url: '../adaptiveReport/adaptiveReport?evaluation_user_id=' + res.evaluation_user_id + '&page_type=1&type=1'
        })
      }).catch((e) => {
        wx.hideLoading();
        wx.showToast({
          title: e,
          icon: 'none',
          duration: 1000
        })
        ClickManager.release();
      })
    })

  },
  initExam(exam) {
   
    let group = this.data.questionGroup;
    //删除空白页给新数据
    if (group.length > 1 && group[group.length - 1].groupTemplete === 6) {
      group.pop()
    }

    let currentNum = 1;
    // 初始化试卷结构
    currentNum = 1;
    for (let item of exam.anwer_question_list) {
      let question = item;
      if (question.group_type == 1) {
        question.num = currentNum;
        currentNum++;
        console.log(question.answer)
        group.push({
          groupTemplete: 3, // 单题
          question_value: question
        })
      }
    }

    // // 添加空白页
    group.push({
      groupTemplete: 6, // 
    })
    this.setData({

      is_first: 0,
      questionGroup: group,
      theta: exam.theta,
      student_score: exam.student_score,
      question_list: exam.question_list,
      question_total_count: exam.question_count
    })
  },
  currentGroupStart: function (event) {
    this.currentGroupBindIndex = this.data.currentGroupBindIndex
    this.startX = event.changedTouches[0].pageX
  },
   //下一题 
   nextSubject(event,_param){
    
    this.currentGroupBindIndex =_param=='move'?this.currentGroupBindIndex:this.data.currentGroupBindIndex
    if (event.currentTarget.dataset.currentindex == this.data.question_total_count - 1) {
      console.log("已经是最后一题")
    } else {
      // if(wx.showLoading()){
      //   return false;
      // }
      if (this.data.question_list.length <= this.currentGroupBindIndex) {
        wx.showToast({
          title: '请选择选项',
          icon: 'none',
          duration: 1000
        })
      } else {
        this.currentGroupBindIndex++
        if(_param!=="move"){
          this.setData({
            currentGroupBindIndex: this.currentGroupBindIndex
          })
        }
        this.timeRecord()
        this.getEvaluation();
      }
    }
  },
  // 记录时间
  timeRecord(){
    this.data.answer_times.push(this.data.current_time-this.data.every_time)
    this.data.every_time =this.data.current_time
  },
  // 切换组
  currentGroupChange: function (event) {
    // 下一组
    if (this.startX - event.changedTouches[0].pageX > 50) {
      this.nextSubject(event,"move")
    }
    // 上一组
    if (event.changedTouches[0].pageX - this.startX > 50) {
      console.log("暂时不支持上一题")
    }
    this.setData({
      currentGroupBindIndex: this.currentGroupBindIndex
    })
  },
  // 组内题目切换
  currentQuestionNumChanged(e) {
    // 取出当前组
    let currentGroup = this.data.questionGroup[this.data.currentGroupIndex];
    // 修改组内当前题目序号
    currentGroup.currentQuestionIndex = e.detail.currentIndex;
    this.setData({
      questionGroup: this.data.questionGroup,
      current_question_num: e.detail.currentNum,
    })
  },
  moveNext() {
    if (this.data.currentGroupIndex < this.data.questionGroup.length - 1) {
      this.setData({
        currentGroupBindIndex: this.data.currentGroupIndex + 1,
      })
    }
  },
  moveLast() {
    if (this.data.currentGroupIndex > 0) {
      this.setData({
        currentGroupBindIndex: this.data.currentGroupIndex - 1,
      })
    }
  },

  //选中单选确定
  singleSelect: function (e) {
    let currentGroup = this.data.questionGroup[this.data.currentGroupBindIndex];
    if (currentGroup.groupTemplete == 3) {
      currentGroup.question_value.options = e.detail.options;
      this.data.answers_list[this.data.currentGroupBindIndex] = JSON.stringify([e.detail.my_answers[0]])
      this.data.question_list[this.data.currentGroupBindIndex] = e.detail.question_id.toString()
      this.data.student_score[this.data.currentGroupBindIndex] = JSON.parse(currentGroup.question_value.answer)[0].includes(e.detail.my_answers[0])  ? 1 : 0;
    }
  },
  //选中多选确定
  mulSelect: function (e) {
    // 取出当前组
    let currentGroup = this.data.questionGroup[this.data.currentGroupIndex];

    if (currentGroup.groupTemplete == 3) {
      currentGroup.question_value.my_answers = e.detail.my_answers;
      currentGroup.question_value.options = e.detail.options;
    } else {
      currentGroup.question_value.sub_questions.map((question) => {
        if (question.question_id == e.detail.question_id) {
          question.my_answers = e.detail.my_answers;
          question.options = e.detail.options;
        }
      });
    }

    for (let category of this.data.exam_category_mode.categorys) {
      for (let question of category.questions) {
        if (question.question_id == e.detail.question_id) {
          question.my_answers = e.detail.my_answers;
          question.options = e.detail.options;
        }
      }
    }

    this.setData({
      questionGroup: this.data.questionGroup,
      exam_category_mode: this.data.exam_category_mode
    })
  },
  //输入input确定
  inputAnswer: function (e) {
    // 取出当前组
    let currentGroup = this.data.questionGroup[this.data.currentGroupIndex];

    if (currentGroup.groupTemplete == 3) {
      currentGroup.question_value.my_answers = e.detail.my_answers;
    } else {
      currentGroup.question_value.sub_questions.map((question) => {
        if (question.question_id == e.detail.question_id) {
          question.my_answers = e.detail.my_answers;
        }
      });
    }

    for (let category of this.data.exam_category_mode.categorys) {
      for (let question of category.questions) {
        if (question.question_id == e.detail.question_id) {
          question.my_answers = e.detail.my_answers;
        }
      }
    }

    this.setData({
      questionGroup: this.data.questionGroup,
      exam_category_mode: this.data.exam_category_mode
    })
  },
  closeHelp: function (e) {
    this.setData({
      showHelp: false
    })
  }
})

