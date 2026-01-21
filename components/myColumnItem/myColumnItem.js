// components/myColumnItem/myColumnItem.js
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

  },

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
  }
})
