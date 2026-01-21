import * as api from '../../api/api.js';
import * as DateHelper from '../../utils/dateHelper.js';
import ShareHelper from '../../utils/shareHelper.js';
import ClickManager from '../../utils/clickManager.js';

Page({
  data: {
    exercise_total_count: 10,
    total_use_time: "12:16",
    exercisesGroup: []
  },
  onLoad: function (options) {
    wx.showLoading({
      title: "加载中..."
    })

    api.getExerciseDetailList().then((res) => {
      this.setData({
        exercise_total_count: res.exercise_total_count,
        total_use_time: res.total_use_time
      })
      this.exercisesConvert(res.exercise);
    })
  },
  onReady: function () {
  },
  onShow() {
    ClickManager.release();
  },
  onHide: function () {
  },
  onUnload: function () {
  },
  onPullDownRefresh: function () {
  },
  onReachBottom: function () {
  },
  onShareAppMessage: function () {
    return ShareHelper.commonShare;
  },
  onPageScroll: function () {
  },
  
  exercisesConvert(exercises) {
    let exercisesGroup = [];
    for (let exercise of exercises) {
      let key = DateHelper.dateFormat(new Date(exercise.create_time), 'yyyy年MM月');
      exercise.stateName = exercise.state == 0 ? '未完成' : '已完成';
      exercise.createTime = DateHelper.dateFormat(new Date(exercise.create_time), 'yyyy-MM-dd hh:mm');
      let groupExist = false;
      for (let group of exercisesGroup) {
        if (group.key == key) {
          groupExist = true;
          group.children.push(
            exercise
          )
        }
      }
      if (!groupExist) {
        exercisesGroup.push({
          isExpand: true,
          key,
          children: [exercise]
        })
      }
    }
    this.setData({ exercisesGroup })
    wx.hideLoading()
  },
})