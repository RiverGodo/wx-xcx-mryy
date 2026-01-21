import ClickManager from '../../utils/clickManager.js';
import SystemManager from '../../utils/systemManager.js';
import * as api from '../../api/api.js';

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    item: Object
  },

  /**
   * 组件的初始数据
   */
  data: {
    showDelBtn: false,
    moveOffset: 0,
    delMoveOffset: -SystemManager.getPerRpxToPx() * 200,
  },

  attached: function () {
    this.MaxMoveOffset = SystemManager.getPerRpxToPx() * 200;
  },
  moved: function () { },
  detached: function () { },

  /**
   * 组件的方法列表
   */
  methods: {
    tapColumn: function () {
      ClickManager.freeze(() => {
        wx.navigateTo({
          url: '../column/column?package_id=' + this.data.item.package_id
        })
      })
    },
    ColumnItemTouchStart(e) {
      this.startPointX = e.touches[0].pageX;
      this.startPointY = e.touches[0].pageY;
      this.startMove = false;
      this.isVertical = false;
    },
    ColumnItemTouchMove(e) {
      // 如果已经开始水平移动就不管了，如果还没开始水平移动先进行了垂直移动，那就再也不用水平移动了
      if (!this.startMove && Math.abs(this.startPointY - e.changedTouches[0].pageY) > 20) {
        this.isVertical = true;
      }

      if (this.isVertical) {
        return;
      }

      var during = this.startPointX - e.changedTouches[0].pageX;

      if (Math.abs(during) > 20) {
        this.startMove = true;
      }

      if (!this.startMove) {
        return;
      }

      if (during > this.MaxMoveOffset) {
        during = this.MaxMoveOffset;
      } else if (during < -this.MaxMoveOffset) {
        during = -this.MaxMoveOffset
      }

      if (this.data.showDelBtn) {
        // 删除状态右划没用
        if (during > 0) {
          return;
        }
        this.setData({
          delMoveOffset: during,
          moveOffset: -this.MaxMoveOffset - during
        })
      } else {
        // 正常状态左划没用
        if (during < 0) {
          return;
        }
        this.setData({
          delMoveOffset: -this.MaxMoveOffset + during,
          moveOffset: -during
        })
      }
    },
    ColumnItemTouchEnd(e) {
      if (this.isVertical || !this.startMove) {
        return;
      }
      var during = this.startPointX - e.changedTouches[0].pageX
      if (this.data.showDelBtn) {
        if (during < -(this.MaxMoveOffset / 6)) {
          this.setData({
            showDelBtn: false,
            delMoveOffset: -this.MaxMoveOffset,
            moveOffset: 0
          })
        } else if (during < 0 && during >= -(this.MaxMoveOffset / 6)) {
          this.setData({
            showDelBtn: true,
            delMoveOffset: 0,
            moveOffset: -this.MaxMoveOffset
          })
        }
      } else {
        if (during > (this.MaxMoveOffset / 6)) {
          this.setData({
            showDelBtn: true,
            delMoveOffset: 0,
            moveOffset: -this.MaxMoveOffset
          })
        } else if (during > 0 && during <= (this.MaxMoveOffset / 6)) {
          this.setData({
            showDelBtn: false,
            delMoveOffset: -this.MaxMoveOffset,
            moveOffset: 0
          })
        }
      }
    },
    handleDelItem(e) {
      api.cancelSubscript({ package_id: e.currentTarget.dataset.pid })
        .then(res => {
          this.triggerEvent('cancelSubscript')
        })
        .catch(error => {
          console.log(error)
        })
    }
  }
})
