import ClickManager from '../../utils/clickManager.js';
import SystemManager from '../../utils/systemManager.js';
import * as api from '../../api/api.js';
Component({
  data: {
    is_android:true,
    is_buy: true,
    price: 200, //价格
    evaluate_id:0,
    stage_count: 1, //当前阶段数
    is_show_exchange: false, //显示兑换
    is_show_get: false, //领取学习记录
    exchange: "", //兑换码
    show_model: false,
    model_status: 1, //当前弹框类型
    schedule: [], //方案
    schemeUser: 0,
    schemeId: 0,
  },
  properties: {
    //pageType 1正常进入  2历史进入
    pageType: {
      type: Number,
      value: 1
    },
    stageCount: {
      type: Number,
      value: 25
    },
    scheme: {
      type: Object,
      observer: function (newVal, oldVal) {
        if (newVal.scheme_id && newVal.scheme_user_id) {
          this.setData({
            schemeId: newVal.scheme_id,
            schemeUser: newVal.scheme_user_id
          })
          this.getUserSchemeInfos()
        }
      },
    },
    //历史报告
    historyReport: {
      type: Object,
      value: {
        history_scheme_id: 0, //历史方案id
        history_scheme_user_id: 0,//用户某一次历史方案id
        history_evaluation_user_id: 0,//测评id 第一次才会有
      }
    },
  },
  ready() {
    this.setData({
      is_android:SystemManager.getSystemInfo().platform==="ios"?false:true
    })
  },
  methods: {
    //获取用户方案
    getUserSchemeInfos() {
      ClickManager.release();
      wx.showLoading({
        title: "加载中...",
        mask: true
      })
      api.getUserSchemeInfo({
        scheme_user_id: this.data.schemeUser, //用户方案id	
        scheme_id: this.data.schemeId,//方案id	
      }).then(res => {
       
        //替换掉所有的标签
        res.point_list.map(item => {
          let progress = 0
          item.question_list.map(e => {
            progress += e.is_answer
          })
          let p = progress / item.question_list.length
          item.percentage = Number.isNaN(p) ? 1 : p
          item.progress_index =Number(item.percentage.toFixed(1))*10+1
        })
        this.setData({
          scheme_id: res.scheme_id,
          evaluate_id: res.scheme_info.evaluate_id, //价格
          is_buy: res.is_buy ? true : false,
          price: res.scheme_info.price, //价格
          schedule: res.point_list
        })
        wx.hideLoading();
      }).catch((e) => {
        wx.hideLoading();
      })
    },
    //添加方案测评
    submitSchemeEvaluation() {
      wx.showLoading({
        title: "加载中..."
      })
      ClickManager.freeze(() => {
        api.submitSchemeEvaluation({
          scheme_user_id: this.data.schemeUser, //用户方案id	
        }).then(res => {
          let url = `../evaluatingChart/evaluatingChart?page_type=${this.data.pageType}&type=${res.type}&scheme_user_id=${res.scheme_user_id}&scheme_id=${res.scheme_id}`
          wx.hideLoading();
          wx.redirectTo({
            url: url
          })
        }).catch((e) => {
          ClickManager.release(true);
          wx.hideLoading();
        })
      })
      
    },
    //获取测评报告
    obtainReport(e) {
      let history = e ? e.currentTarget.dataset.history : false
      let page_type = this.data.pageType
      if (page_type === 1 && !history) {
        //提交方案测评报告
        this.submitSchemeEvaluation()
      } else if (page_type === 2 && !history) {
        //跳转本次测评报告
        wx.navigateTo({
          url: `../evaluatingChart/evaluatingChart?page_type=${page_type}&type=2&scheme_user_id=${this.data.schemeUser}&scheme_id=${this.data.schemeId}`
        })
      } else {
        //跳转上一次测评报告
        let url = ""
        let report = this.data.historyReport
        if (report.history_evaluation_user_id) {
          url = `../evaluatingChart/evaluatingChart?page_type=2&type=1&evaluation_user_id=${report.history_evaluation_user_id}&scheme_id=${this.data.schemeId}`
        } else {
          url = `../evaluatingChart/evaluatingChart?page_type=2&type=2&scheme_user_id=${report.history_scheme_user_id}&scheme_id=${report.history_scheme_id}`
        }
        wx.navigateTo({
          url: url
        })
      }
    },
    //去学习课程
    goStudy(e) {
      let product_id = e.currentTarget.dataset.product
      //测试数据
      wx.navigateTo({
        url: '../product/product?is_scheme=true&product_id=' + product_id
      })
    },
    //去答题
    goAnswer(e) {
      //已经做过直接舔砖解析页
      if (e.currentTarget.dataset.isanswer) {
        wx.navigateTo({
          url: `../examResult/examResult?status=1&type=2&object_id=${this.data.schemeUser}&user_question_id=${e.currentTarget.dataset.question}`
        })
      } else {
        wx.navigateTo({
          url: `../exam/exam?status=1&type=2&object_id=${this.data.schemeUser}&user_question_id=${e.currentTarget.dataset.question}`
        })
      }
    },
    //跳转历史学习方案
    getHistoryStudy() {
      wx.navigateTo({
        url: '../studyPlan/studyPlan'
      })
    },
    //领取学习报告弹框
    handleGet(e) {
      let status = e.currentTarget.dataset.status
      //如果是历史进入直接跳转
      if (status == 1 && this.data.pageType == 2) {
        this.obtainReport()
      } else {
        let schedule = this.data.schedule
        let percentageadd = 0
        this.data.schedule.map(item => {
          percentageadd += item.percentage
        })
        //全部题做完后方可领取测评报告
        if (percentageadd !== schedule.length) {
          this.setData({
            show_model: e.currentTarget.dataset.show,
            model_status: status||1
          })
        } else {
          this.obtainReport()
        }
      }
    },
    // 购买
    buy() {
      var that = this;
      if (that.data.price != 0) {
        ClickManager.freeze(() => {
          api.getSign({ related_id: that.data.evaluate_id, type: 3 }).then(res => {
            wx.requestPayment({
              'timeStamp': res.timeStamp,
              'nonceStr': res.nonceStr,
              'package': res.package,
              'signType': res.signType,
              'paySign': res.paySign,
              'success': function (success_res) {
                ClickManager.release(true);
                that.setData({
                  is_buy: true,
                  show_model:false
                })
                wx.showToast({
                  title: '购买成功',
                  icon: 'success',
                  duration: 2000
                })
  
              },
              'fail': function (fail_res) {
                ClickManager.release(true);
                wx.showToast({
                  icon: 'none',
                  title: '支付失败',
                  duration: 2000
                })
              }
            })
          });
        })
       
      } else {
        // api.buyFree({ related_id: that.data.product_id, type: 2 }).then(res => {
        //   wx.showToast({
        //     title: '获取成功',
        //     icon: 'success',
        //     duration: 2000
        //   })
        //   wx.redirectTo({
        //     url: '../product/product?product_id=' + this.data.product_id + '&package_id=' + this.data.package_id
        //   })
        // });
      }
    }
  }
});