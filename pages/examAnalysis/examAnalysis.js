import ClickManager from '../../utils/clickManager.js';
import SystemManager from '../../utils/systemManager.js';
import * as api from '../../api/api.js';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    autoplay: false,
    exercise_id: 0,

    isShowQuestionNum: 0,
    current_question_num: 0,
    current_category_name: "",
    question_total_count: 30,

    questionGroup: [],
    currentGroupIndex: 0,
    currentGroupBindIndex: 0,

    exercise_name: '',
    video_src: '',
    isShowVideo: false,
    status:0, //页面状态  0正常答题解析 1评测答题解析 
    type:1,//status不为0时 类型（1:测评，2:方案题）
    object_id:0,//status不为0时 用户做题记录id（测评时为evaluation_user_id，方案时为scheme_user_id）
    user_question_id:0, //type 为2时的题id
  },
  onLoad: function (options) {
    let autoplay = SystemManager.getIsConnected() ? SystemManager.getNetworkType() == 'wifi' ? true : false : false;
    this.setData({
      log_id: options.log_id,
      status:Number(options.status)?1:0,
      type: Number(options.type)||0,
      object_id: Number(options.object_id)||0,
      user_question_id: Number(options.user_question_id)||0,
      autoplay
    })
  },
  onUnload: function () {
  },
  onReady: function () {
  },
  onShow() {
    ClickManager.release();
    wx.showLoading({
      title: "加载中..."
    })
    //页面状态  0正常答题结果 1评测答题结果 
     if(this.data.status){
       this.setData({
        current_question_num:1
       })
      this.getUserEvaluationAnswers()
     }else{
      this.getExerciseAnswerResult()
    }
    
  },
  getExerciseAnswerResult(){
    api.getExerciseAnswerResult({
      log_id: this.data.log_id,
    }).then(res => {
      this.initExam(res);
      wx.setNavigationBarTitle({
        title: res.exercise_name
      })
      wx.hideLoading();
    }).catch((e) => {
      wx.hideLoading();
    })
  },
  getUserEvaluationAnswers(){
    let jsonEval = {
      type: this.data.type, 
      object_id:this.data.object_id
    }
    if(this.data.type===2){
      jsonEval.user_question_id=this.data.user_question_id
    }
    api.getUserEvaluationAnswers(jsonEval).then(res => {
      let exams={}
      //把我的答案放到sub_questions中
      res.map(item=>{
        item.type=2;
        item.answer= item.answer.replace(/<[^>]+>/g, "")
        if(item.sub_questions&&item.sub_questions.length>0){
          item.sub_questions.map((e,index)=>{
            e.my_answer=res[0].my_answer[index]?res[0].my_answer[index].my_answers:[]
            e.answer_state =res[0].my_answer[index]?(e.answer.includes(res[0].my_answer[index].my_answers[0])?1:0):0
          })
        } 
        //单选题是否回答正确
        if(item.group_type===1){
          item.answer_state=(item.answer===JSON.stringify(item.my_answer)?1:0)
        }
      })
      exams.questions=res
      
      //group_type===2 只针对于方案中的单道提有效
      if(res[0].group_type===2){
        exams.question_total_count =res[0].my_answer.length
      }else{
        exams.question_total_count =res.length
      }
      exams.exercise_name="测评结果"
      this.initExam(exams);
      wx.hideLoading()
    })
  },
  initExam(exam) {
    let group = [];
    let isShowQuestionNum = true;

    // 初始化试卷结构
    let currentNum = 1;
    for (let item of exam.questions) {
      if (item.type == 2) {
        let question = item;
        if (question.group_type == 1) {
          question.num = currentNum;
          currentNum++;
          group.push({
            groupTemplete: 3, // 单题
            question_value: question
          })
        } else if (question.group_type == 2) {
          if (question.content) {
            // 替换组题题目中的序号
            let reg = /<u[^>]*>\s*[0-9]?[0-9]\s*<\/u>/g
            let arr = question.content.match(reg);
            for (let index in arr) {
              question.content = question.content.replace(arr[index], "<span>__" + (parseInt(index) + currentNum) + "__</span>")
            }

            reg = /<u>[^<]+<\/u>/g
            arr = question.content.match(reg);
            for (let index in arr) {
              let newstr = arr[index].replace("<u>", "").replace("</u>", "");
              question.content = question.content.replace(arr[index], "<span style='border-bottom:1px solid #333333'>" + newstr + "</span>")
            }
          }
          // // 替换组题题目中的序号
          // let reg = /<u[^>]+>[^<]+<\/u>/g
          // let arr = question.content.match(reg);
          // for (let index in arr) {
          //   question.content = question.content.replace(arr[index], "<span>__" + (parseInt(index) + currentNum) + "__</span>")
          // }
          for (let sub_question of question.sub_questions) {
            sub_question.num = currentNum;
            currentNum++;
          }
          group.push({
            groupTemplete: 4, // 组题
            currentQuestionIndex: 0,
            question_value: question
          })
        }
      }
    }

    console.log(group)

    this.setData({
      isShowQuestionNum,
      question_total_count: exam.question_total_count,
      exercise_name: exam.exercise_name,
      questionGroup: group,
      current_question_num: group[0].question_value.num,
      current_category_name: group[0].question_value.category_name
    })
  },
  // 切换组
  currentGroupChange: function (event) {
    let currentGroup = this.data.questionGroup[event.detail.current];

    let isShowQuestionNum = false;
    if (currentGroup.groupTemplete == 3) {
      isShowQuestionNum = true;
      this.setData({
        current_question_num: currentGroup.question_value.num,
        current_category_name: currentGroup.question_value.category_name
      })
    } else if (currentGroup.groupTemplete == 4) {
      isShowQuestionNum = true;
      this.setData({
        current_question_num: currentGroup.question_value.sub_questions[currentGroup.currentQuestionIndex].num,
        current_category_name: currentGroup.question_value.sub_questions[currentGroup.currentQuestionIndex].category_name
      })
    }

    this.setData({
      isShowQuestionNum,
      currentGroupIndex: event.detail.current,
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
      current_category_name: e.detail.categoryName,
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
  playVideo: function (e) {
    if (!this.data.autoplay) {
      wx.showModal({
        title: '提示',
        content: '当前正在使用2G/3G/4G环境，是否继续播放？',
        success: (res) => {
          if (res.confirm) {
            this.setData({
              isShowVideo: true,
              video_src: e.detail
            })
          } else if (res.cancel) {
          }
        }
      })
    } else {
      this.setData({
        isShowVideo: true,
        video_src: e.detail
      })
    }
  },
  closePlayVideo: function (e) {
    this.setData({
      isShowVideo: false,
    })
  },
})

