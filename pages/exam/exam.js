import ClickManager from '../../utils/clickManager.js';
import SystemManager from '../../utils/systemManager.js';
import * as api from '../../api/api.js';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    product_id: 0,
    package_id: 0,
    exercise_id: 0,
    showHelp: true,

    timer: 0,
    current_time: 0,

    isShowQuestionNum: false,
    current_question_num: 0,
    question_total_count: 30,

    questionGroup: [],
    currentGroupIndex: 0,
    currentGroupBindIndex: 0,

    exercise_name: '',
    exam_category_mode: {},
    status: 0, //页面状态  0正常答题 1方案答题
    type: 1, //status不为0时 类型（1:测评，2:方案题）
    object_id: 0, //status不为0时 用户做题记录id（测评时为evaluation_user_id，方案时为scheme_user_id）
    user_question_id: 0, //status不为0时
    exercise_type:-1,


  },
  onLoad: function (options) {
    this.setData({
      product_id: options.product_id || 0,
      package_id: options.package_id || 0,
      exercise_id: options.exercise_id || 0,
      status: Number(options.status) ? 1 : 0,
      type: Number(options.type) || 0,
      object_id: Number(options.object_id) || 0,
      user_question_id: Number(options.user_question_id) || 0,
    })
  },
  onUnload: function () {
    clearInterval(this.data.timer);
  },
  onReady: function () {
    ClickManager.release();
    wx.showLoading({
      title: "加载中..."
    })
    //页面状态  0正常答题结果 1评测答题结果 
    if (this.data.status) {
      this.setData({
        current_question_num: 1
      })
      this.getSchemeQuestionList()
    } else {
      this.getQuestionList()
    }
  },
  onShow() {},
  getSchemeQuestionList() {
    api.getSchemeQuestionList({
      type: 2,
      scheme_user_id: this.data.object_id,
      user_question_id: this.data.user_question_id
    }).then(res => {
      console.log(res)
      let exams = {}
      res.map(item => {
        item.type = 2
      })
      exams.questions = res
      exams.question_total_count = res[0].sub_questions.length
      console.log("数量" + exams.question_total_count)
      exams.exercise_name = "测评结果"
      this.initExam(exams);
      wx.hideLoading()
    })
  },
  getQuestionList() {
    api.getQuestionList({
      package_id: this.data.package_id,
      product_id: this.data.product_id,
      exercise_id: this.data.exercise_id,
    }).then(res => {
      this.initExam(res);
      wx.setNavigationBarTitle({
        title: res.exercise_name
      })
      wx.hideLoading();
      // this.setData({
      //   showHelp: SystemManager.isShowExamHelper()
      // })
    }).catch((e) => {
      wx.hideLoading();
    })
  },
  initExam(exam) {
    // 开启计时器

    let timer = setInterval(() => {
      this.setData({
        current_time: this.data.current_time + 1,
      })
    }, 1000);

    let group = [];
    let categorys = [];
    if (this.data.status == 1) {
      //如果是从测评过来默认是有值
      categorys = [{
        questions: []
      }];
    }


    let currentNum = 1;

    // 初始化目录
    for (let item of exam.questions) {
      if (item.type == 1) {
        // tag
        let tag = item;
        categorys.push({
          category_id: tag.tag_category_id,
          category_title: tag.tag_title,
          score: tag.tag_score,
          questions: [],
        })
      } else if (item.type == 2) {

        // question
        let question = item;
        if (question.sub_questions) {
          for (let sub_question of question.sub_questions) {
            sub_question.num = currentNum;
            currentNum++;
            categorys[categorys.length - 1].questions.push(sub_question);
          }
        } else {
          question.num = currentNum;
          currentNum++;
          categorys[categorys.length - 1].questions.push(question);
        }
      }
    }
    console.log(categorys)
    let exam_category_mode = {
      exam_title: exam.exercise_name,
      level: exam.level,
      total_score: exam.total_score,
      categorys
    }

    // 初始化试卷基本信息
    let isShowQuestionNum = false;
    this.setData({
      exercise_type:exam.exercise_type
    })
    if (exam.exercise_type == 1) {
      // 套题
      isShowQuestionNum = false;
      // 增加套题目录
      group.push({
        groupTemplete: 1, // 目录
        category: exam_category_mode
      })
    } else {
      // 专项
      isShowQuestionNum = false;
    }
    //页面状态  0正常答题结果 1评测答题结果 
    if (this.data.status) {
      isShowQuestionNum = true
    }
    // 初始化试卷结构
    currentNum = 1;
    for (let item of exam.questions) {
      if (item.type == 1) {
        // tag
        let tag = item;
        group.push({
          groupTemplete: 2, // tag
          tag_value: {
            tag_title: tag.tag_title,
            tag_content: tag.tag_content
          }
        })
      } else if (item.type == 2) {
        // question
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

    // 添加统计页
    group.push({
      groupTemplete: 5, // 统计
    })
    
    this.setData({
      timer,
      isShowQuestionNum,
      question_total_count: exam.question_total_count,
      exercise_name: exam.exercise_name,
      questionGroup: group,
      exam_category_mode,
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
      })
    } else if (currentGroup.groupTemplete == 4) {
      isShowQuestionNum = true;
      this.setData({
        current_question_num: currentGroup.question_value.sub_questions[currentGroup.currentQuestionIndex].num,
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
  submitAnswers() {
    let answers = [];
    for (let category of this.data.exam_category_mode.categorys) {
      for (let question of category.questions) {
        let answer = {
          question_id: question.question_id,
          num: question.num,
          answer: question.my_answers,
          parent_id: question.parent_id
        };

        answers.push(answer)
      }
    }
    api.submitAnswer({
      product_id: this.data.product_id,
      package_id: this.data.package_id,
      exercise_id: this.data.exercise_id,
      total_second: this.data.current_time,
      answers: answers
    }).then(res => {
      wx.redirectTo({
        url: '../examResult/examResult?log_id=' + res + `&exercise_type=${this.data.exercise_type}&exercise_id=${this.data.exercise_id}`
      })
    })
  },
  submitSchedule() {
    let answers = {
      answer_result: 1,
      user_question_id: this.data.user_question_id,
      answer: [],
    };
    let status = 0;
    for (let category of this.data.exam_category_mode.categorys) {
      for (let question of category.questions) {
        if (!question.my_answers) {
          status = 1;
          break;
        }
        let result = question.answer.includes(question.my_answers[0]) ? 1 : 0
        answers.answer_result = result && answers.answer_result
        answers.answer.push({
          my_answers: question.my_answers,
          question_id: question.question_id,
          answer_time: this.data.current_time,
          result: result
        })
      }
    }
    if (status == 1) {
      wx.showToast({
        title: '请答完所有题',
        icon: 'none',
        duration: 1000
      })
      return false;
    }
    answers.answer = JSON.stringify(answers.answer)
    api.addSchemeQuestionAnswers({
      question_answer_list: [answers],
    }).then(res => {
      wx.redirectTo({
        url: `../examResult/examResult?status=1&type=2&object_id=${this.data.object_id}&user_question_id=${this.data.user_question_id}`
      })
    })
  },
  submit: function (event) {
    //如果是从测评过来添加方案题答案
    if (this.data.status == 1) {
      this.submitSchedule()
    } else {
      this.submitAnswers()
    }
  },
  singleSelect: function (e) {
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