

import * as api from '../../api/api.js';
import UserManager from '../../utils/userManager.js';
import ClickManager from '../../utils/clickManager.js';
import * as DateHelper from '../../utils/dateHelper.js';
import SystemManager from '../../utils/systemManager.js';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {},
    avg_grade: "",//登记
    grade_level: "", //优秀水平
    knowledgePoint: ["主旨大意", "细节理解", "推理判断", "词义猜测", "七选五"],
    result_intro: ["还有很大潜力可以挖掘，建议往后在重点学习相关内容，相信会有显著的提升。", "基础题型还不是太牢靠，建议在往后的学习过程中要注意基础，答卷时候一定要仔细审题，切忌马虎大意。", "已经很不错了呢，可以在接下来的学习中注重一下稍有些难度的题型，可以给自己设立稍微高一些目标哦", "非常好！相信在平时的学习中该部分你也一定属于拔尖水平，还请戒骄戒躁继续保持。"],
    rank: "0", //全省排名百分比
    lead_rank: "0", //领先百分比
    answer_time:0, //答题时间
    gunter_data:[],
    gunter_section:[],
    pie_data: [], //饼图数据
    rader_data: [],//雷达图数据
    broken_data: [], //多折线图数据
    broken_date: [],//多折线图日期
    broken_score_date:[],//单折线图阅读能力数据
    average_scores: "0",//平均阅读水平
    type: 1,//类型（1:测评，2:方案题）
    page_type: 1, //page_type 1正常进入  2历史进入
    evaluation_user_id: 0,//用户做题记录id（测评时为evaluation_user_id，方案时为scheme_user_id）
    scheme_user_id: 0,//用户方案id
    scheme_id: 0, //用户方案id
    show_intro:false, // 说明弹框
    hidden_intro:true,// 提高流畅度
    show_des:false, // 说明弹框 
    cur_time:"",
    scrollTop:0,
    level:0,
    code:''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    let param = options
    this.setData({
      page_type: Number(param.page_type),////page_type 1正常进入  2历史进入
      type: Number(param.type),//类型（1:测评，2:方案题）
      evaluation_user_id: Number(param.evaluation_user_id) || 0,//用户做题记录id（测评时为evaluation_user_id，方案时为scheme_user_id）
      scheme_user_id: Number(param.scheme_user_id) || 0,//用户方案id
      scheme_id: Number(param.scheme_id),//用户方案id
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {
    ClickManager.release();
    UserManager.getUserInfo().then((user) => {
      this.setData({
        userInfo: user
      })
      this.getAdaptEvaluationReport()
    }).catch(error => {
      console.log(error)
    });
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },
  onPageScroll:function(_scroll){
    if(SystemManager.getSystemInfo().platform==="ios"){
      this.setData({
        scrollTop:_scroll.scrollTop
      })
    }
  },
  getAdaptEvaluationReport() {
    wx.showLoading({
      title: "加载中...",
      mask: true
    })
    api.getAdaptEvaluationReport({
      type: this.data.type, //类型（1:测评，2:方案题）
      object_id: this.data.type === 1 ? this.data.evaluation_user_id : this.data.scheme_user_id
    }).then(res => {
      let broken_date = []
      let broken_data = [{
        color: "#62BB00",
        datas: []
      }, {
        color: "#F5A623",
        datas: []
      }, {
        color: "#F16B31",
        datas: []
      }, {
        color: "#3F8BE7",
        datas: []
      }, {
        color: "#C626EE",
        datas: []
      }]
      let broken_score =[]
      let data = res.data
      if (data) {
        data.map(item => {
          broken_date.push(DateHelper.dateFormat(new Date(item.create_time), 'MM-dd'))
          let sum_score=0
          item.image.score.map((s, index) => {
            broken_data[index].datas.push(s)
            sum_score+=s
          })
          broken_score.push(sum_score/5)
        })
      }
      let cur_data =res.msg[0]
      let image = cur_data.image
      let cur_time = DateHelper.dateFormat(new Date(cur_data.create_time), 'yyyy-MM-dd')
      if (image.grade) {
        image.grade.map(item => {
          item.length = 4
          item[0] = Number((item[0] * 100).toFixed(0));
          switch (item[1]) {
            case "较差": item[2] = "#8C9095"; item[3] = this.data.result_intro[0]; break;
            case "中等": item[2] = "#F16B31"; item[3] = this.data.result_intro[1]; break;
            case "良好": item[2] = "#62BB00"; item[3] = this.data.result_intro[2]; break;
            case "优秀": item[2] = "#F5A623"; item[3] = this.data.result_intro[3]; break;
          }
        })
      }
      //甘特图数据
      let section_list_area=[] //甘特图区间
      if(image.section_list){
        image.section_list.map(item=>{
          let area_sec=[]
          item.unshift(0)
          item.sort()
          item.push(100)
          item.map((t,i)=>{
            if(i>0){
              area_sec.push(item[i]-item[i-1])
            }
          })
          section_list_area.push(area_sec)
        })
      }
      let gunter_section = [ {
        name: "较差区间",
        color: "#c9cce0",
      }, {
        name: "中等区间",
        color: "#f6a500",
      }, {
        name: "及格区间",
        color: "#ec8345",
      },{
        name: "优秀区间",
        color: "#be4f22",
      }]
      let gunter_data=[]
      if(image.score){
        image.score.map((sitem,sindex)=>{
          gunter_data.push({
            name:this.data.knowledgePoint[sindex],
            coord:sitem,
            level:section_list_area[sindex],
          })
        })
      }
      let broken_score_date =[{
        color:"#f16b31",
        datas:broken_score
      }]
      let minute = Math.floor((cur_data.answer_time/60))
      let second = cur_data.answer_time%60
      let answer_time = minute != 0 ? (minute+'分'):'' + second != 0 ? (second+'秒') : (0 +'秒')
      this.setData({
        cur_time,
        answer_time,
        broken_data,
        broken_date,
        gunter_data,
        gunter_section,
        broken_score_date,
        avg_grade: image.avg_grade[1],
        grade_level: image.grade_rank,
        rader_data: image.score,
        pie_data: image.grade,
        rank: (image.rank[1] * 100).toFixed(0) + "%",
        lead_rank: ((1 - image.rank[1]) * 100).toFixed(0) + "%",
        average_scores: (image.score.reduce(function (prev, cur, index, array) {
          return prev + cur
        }) / 5).toFixed(0),
        level:image.level,
        code:image.code
      })
      setTimeout(() => {
        wx.hideLoading();
      }, 1000)
    }).catch((e) => {
      wx.hideLoading();
    })
  },
  copy(){
    wx.setClipboardData({
      data: this.data.code,
      success (res) {
        wx.getClipboardData({
          success (res) {
            console.log(res.data) // data
          }
        })
      }
    })
    
  },
  toExchange(){
    wx.navigateTo({
      url: '/pages/exchange/exchange'
    })
  },
  modelDes(e){
    let status = e.currentTarget.dataset.status
    this.setData({
      show_des:status
    })
    if(status){
      wx.showLoading({
        title: "加载中...",
        mask: true
      })
      this.setData({
        show_des:true
      })
      setTimeout(() => {
        wx.hideLoading()
        this.setData({
          hidden_intro:false
        })
      }, 300)
    }else{
      this.setData({
        hidden_intro:true,
        show_des:false,
      })
    }
    
  },
  //关闭弹窗
  modelIntro(e){
    let status = e.currentTarget.dataset.status
    this.setData({
      show_intro:status,
    })
    if(status){
      wx.showLoading({
        title: "加载中...",
        mask: true
      })
      this.setData({
        show_intro:true
      })
      setTimeout(() => {
        wx.hideLoading()
        this.setData({
          hidden_intro:false
        })
      }, 300)
    }else{
      this.setData({
        hidden_intro:true,
        show_intro:false,
      })
    }
    
  },
   //加载图片
  //  imgLoad(){
  //   this.setData({
  //     hidden_intro:false
  //   })
  // },
  //获取测评答题记录
  getHistoryEvaluating() {
    wx.navigateTo({
      url: '../examResult/examResult?status=1&type=1&object_id=' + this.data.evaluation_user_id
    })
  },
})