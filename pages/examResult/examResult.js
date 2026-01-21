// pages/examResult/examResult.js
import * as api from '../../api/api.js';
import ClickManager from '../../utils/clickManager.js';
import ShareHelper from '../../utils/shareHelper.js';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    log_id: 0,
    status:0, //页面状态  0正常答题结果 1评测答题结果 
    type:1,//status不为0时 类型（1:测评，2:方案题）
    object_id:0,//status不为0时 用户做题记录id（测评时为evaluation_user_id，方案时为scheme_user_id）
    user_question_id:0, //type 为2时的题id
    exercise_type:-1 // 练习类型
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      log_id: options.log_id||0,
      type: Number(options.type)||0,
      object_id: Number(options.object_id)||0,
      status:Number(options.status)?1:0,
      user_question_id:Number(options.user_question_id)||0,
      exercise_type:Number(options.exercise_type),
      exercise_id:Number(options.exercise_id)
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    ClickManager.release();
    wx.showLoading({
      title: "加载中..."
    })
    //页面状态  0正常答题结果 1评测答题结果 
    if(this.data.status){
      this.getUserEvaluationAnswers()
    }else{
      this.getExerciseAnswerResult()
    }
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {
    return ShareHelper.commonShare;
  },
  getExerciseAnswerResult(){
    api.getExerciseAnswerResult({
      log_id: this.data.log_id
    }).then(res => {
      let categorys = [];
      for (let item of res.simple_result) {
        if (item.type == 1) {
          // tag
          let tag = item;
          categorys.push({
            category_id: tag.tag_category_id,
            category_title: tag.tag_title,
            questions: [],
          })
        } else {
          let question = item;
          categorys[categorys.length - 1].questions.push(question);
        }
      }
      res.categorys = categorys;

      this.setData({
        ...res
      })
      wx.hideLoading()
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
      let categorys = [];
      let questions=[]
      res.map((item,index)=>{
          let status =0
        
          if(item.group_type==2){
            item.answer_result=[]
            item.my_answer.map((item,index)=>{
              let status =0
              switch(item.result){
                case 1:status=1; break;
                case 0:status=2; break;
                case 2:status=3; break;
              }
              questions.push({
                "num": index+1,
                "answer_state": status
              })
            })
          }else{
          switch(item.answer_result){
            case 1:status=1; break;
            case 0:status=2; break;
            case 2:status=3; break;
          }
          questions.push({
            "num": index+1,
            "answer_state": status
          })
          }
          
        })
      categorys.push({
        questions:questions
      })
      this.setData({
        ...res,
        categorys
      })
      wx.hideLoading()
    })
  },
  analysisTap() {
    ClickManager.freeze(() => {
      if(this.data.status===0){
        wx.navigateTo({
          url: '../examAnalysis/examAnalysis?log_id=' + this.data.log_id
        })
      }else{
        let url = `../examAnalysis/examAnalysis?status=1&type=${this.data.type}&object_id=${this.data.object_id}`
        //方案中的题添加某题id
        if(this.data.user_question_id){
          url+=`&user_question_id=${this.data.user_question_id}`
        }
        wx.navigateTo({
          url: url
        })
      }
     
    })
  },
  resultTap(){
    wx.navigateTo({
      url: '/pages/presentation/presentation?exercise_id=' + this.data.exercise_id + `&log_id=${this.data.log_id}`
    })
  }
})