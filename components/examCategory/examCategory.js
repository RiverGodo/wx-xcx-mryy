// components/examCategory/examCategory.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    exam: {
      type: Object,
      value: {
        exam_title: '2017年普通高等学校招生全国统一考试北京卷',
        level: '4.6',
        total_score: 150,
        categorys: [
          {
            category_id: 1,
            category_title: '听力题',
            score: 40,
          },
          {
            category_id: 2,
            category_title: '填空题',
            score: 40,
          },
          {
            category_id: 3,
            category_title: '解答题',
            score: 70,
          },
        ]
      },
    },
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

  }
})
