// components/sectionList/sectionList.js
import ClickManager from '../../utils/clickManager.js'
import * as api from '../../api/api.js';

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    dataSource: Array,
    headerName: String,
    itemName: String,
    disableExpend: Boolean,
  },

  /**
   * 组件的初始数据
   */
  data: {
    showDelBtn: false
  },
  /**
   * 组件的方法列表
   */
  methods: {
    handleExpandChild: function (event) {
      if (this.data.disableExpend) {
        return
      }

      let newDataSource = this.data.dataSource.map(item => {
        if (item.key == event.currentTarget.dataset.item.key) {
          item.isExpand = !item.isExpand;
        }
        return item
      })

      this.setData({
        dataSource: newDataSource
      })
    },
    handleTapRecordItem: function (event) {
      var that = this;
      ClickManager.freeze(function () {
        wx.navigateTo({
          url: '../examResult/examResult?log_id=' + event.currentTarget.dataset.logid
        })
      })
    },
    handleWrongTap: function (event) {
      var that = this;
      ClickManager.freeze(function () {
        wx.navigateTo({
          url: '../wrongDetail/wrongDetail?question_id=' + event.currentTarget.dataset.questionid + '&is_group=' + event.currentTarget.dataset.isgroup
        })
      })
    },
    wrongItemtouchStart(e) {
      this.startPointX = e.touches[0].pageX;
    },
    wrongItemtouchMove(event) {
      var during = this.startPointX - event.touches[0].pageX

      if (during < 0 && Math.abs(during) > 50) {
        let newDataSource = this.data.dataSource.map(item => {
          if (item.key == event.currentTarget.dataset.item.key) {
            item.children.find(itemChild => {
              if (event.currentTarget.dataset.isgroup) {
                return itemChild.question_article_id == event.currentTarget.dataset.questionid
              } else {
                return itemChild.question_id == event.currentTarget.dataset.questionid
              }
            }).showDelBtn = false
          }
          return item
        })
        // 隐藏删除按钮
        this.setData({
          dataSource: newDataSource
        })
      } else if (during > 0 && Math.abs(during) > 50) {
        let newDataSource = this.data.dataSource.map(item => {
          if (item.key == event.currentTarget.dataset.item.key) {
            item.children.find(itemChild => {
              if (event.currentTarget.dataset.isgroup) {
                return itemChild.question_article_id == event.currentTarget.dataset.questionid
              } else {
                return itemChild.question_id == event.currentTarget.dataset.questionid
              }
            }).showDelBtn = true
          }
          return item
        })
        // 显示删除按钮
        this.setData({
          dataSource: newDataSource
        })
      }
    },
    // TODO 删除
    handleDelItem(event) {
      let param = {}
      if (event.currentTarget.dataset.isgroup) {
        param.question_article_id = event.currentTarget.dataset.questionid
      } else {
        param.question_id = event.currentTarget.dataset.questionid
      }

      api.removeWrongNote(param).then(res => {
        let group = this.data.dataSource.find(item => {
          return item.key == event.currentTarget.dataset.item.key
        })
        if (group) {
          removeByValue(group.children, event.currentTarget.dataset.isgroup, event.currentTarget.dataset.questionid)
          this.setData({
            dataSource: this.data.dataSource
          })
        }
      })
    }
  }
})

function removeByValue(arr, isgroup, val) {
  for (var i = 0; i < arr.length; i++) {
    if (isgroup) {
      if (arr[i].question_article_id == val) {
        arr.splice(i, 1);
        break;
      }
    } else {
      if (arr[i].question_id == val) {
        arr.splice(i, 1);
        break;
      }
    }
  }
}
