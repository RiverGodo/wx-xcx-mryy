import * as echarts from '../../ec-canvas/echarts';

Component({
  data: {
    ec_bar: {

    }
  },
  properties: {
    gunterData: {
      type: Array,
      value: [{
        name: "主旨大意", //名称
        coord: 10, //该名称下的等级点
        level: [20, 30, 20, 30]//等级范围
      }, {
        name: "细节理解",
        coord: 10,
        level: [20, 30, 20, 30]
      }, {
        name: "推理判断",
        coord: 10,
        level: [20, 30, 20, 30]
      }, {
        name: "词义猜测",
        coord: 10,
        level: [20, 30, 20, 30]
      }, {
        name: "七选五",
        coord: 10,
        level: [20, 30, 20, 30]
      }]
    },
    sections: {
      type: Array,
      value: [ {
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
    },
  },
  methods: {
    echartInit(e) {
      this.initChart(e.detail.canvas, e.detail.width, e.detail.height);
    },
    initChart(canvas, width, height) {
      const chart = echarts.init(canvas, null, {
        width: width,
        height: height
      });
      canvas.setChart(chart);
      //图标 小程序只支持svg矢量图路径
      let symbol = 'path://M9.95475274,8.90908853 C9.95475274,8.54545202 9.72850868,7.45454837 8.14479632,7.2727223 C6.38009318,7.04544997 5.9728525,6.36363201 5.9728525,6.36363201 L5.9728525,6 C6.42534161,5.68181405 6.74208349,5.1363593 6.92307914,4.54545534 C7.1945726,4.45454632 7.37556824,4.18181884 7.46606509,3.81818331 C7.5113139,3.5 7.42081628,3.1818204 7.23982102,3.04545622 C7.23982102,2.72727477 7.28506984,2.45454739 7.28506984,2.22727506 C7.28506984,1.81818448 7.14932359,1.4090939 6.96832795,1.09090854 C7.1040742,0.954545339 7.28506984,0.772727086 7.37556766,0.5 C7.1040742,0.636362908 6.69683449,0.545454173 6.15384562,0.318181454 C5.74660591,0.0909091264 5.38461462,0 4.97737686,0 C3.71041125,0 2.71493619,1 2.6696829,2.22727409 C2.6696829,2.45454641 2.6696829,2.72727379 2.71493172,3.04545525 C2.53393608,3.18181845 2.44343825,3.45454583 2.48868765,3.81818233 C2.53393656,4.18181884 2.76018111,4.45454524 2.98642518,4.54545437 C3.16742082,5.1363632 3.48416271,5.72727008 3.98190024,6.04545349 L3.98190024,6.36363494 C3.98190024,6.36363494 3.61990896,7.0454529 1.80995642,7.27272523 C0.180993698,7.5 0,8.59090805 0,8.90909146 L0,9.22727291 C0,9.63636349 0.361991285,10 0.814479418,10 L9.18552058,10 C9.63800969,10 10,9.63636349 10,9.22727291 L10,8.90909146 L9.95475109,8.90909146 L9.95475274,8.90908853 Z';
      let y_name = []
      let mark_data = []
      let series_data = []
      let gunter_data = this.data.gunterData
      let range = this.data.sections
      range.map(item => {
        series_data.push({
          name: item.name,
          type: 'bar',
          stack: '总量',
          itemStyle: {
            color: item.color,
          },
          data: []
        })
      })
      gunter_data.map((item, index) => {
        y_name.push(item.name)
        mark_data.push({
          name: item.name,
          coord: [item.coord, index]
        })
        item.level.map((l, i) => {
          series_data[i].data.push(l)
        })
      })
      var option = {
        animation: true,
        tooltip: {
          trigger: 'axis',
          axisPointer: {            // 坐标轴指示器，坐标轴触发有效
            type: 'shadow'        // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        // legend: {
        //   data: range,
        //   bottom:0
        // },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          top:"0",
          containLabel: true
        },
        xAxis: {
          type: 'value',
          axisLine:{
            show:false,
          },
          axisTick:{
            show:false,
          },
          axisLabel:{
            color:"#8C9095"
          },
          splitLine:{
            lineStyle:{
              color:"rgba(140,144,149,0.30)",
              type:"dotted"
            },
          },
        },
        yAxis: {
          type: 'category',
          axisLine:{
            show:false,
          },
          axisTick:{
            show:false,
          },
          axisLabel:{
            color:"#444444"
          },
          data: y_name
        },
        series: [
          {
            name: '图标',
            type: 'bar',
            stack: '总量',
            barWidth : 16,
            markPoint: {
              symbol: symbol,
              // symbolKeepAspect: true,// 如果 symbol 是 path:// 的形式，是否在缩放时保持该图形的长宽比。
              symbolSize: 12,
              data: mark_data
            },
            itemStyle:{
               color:"white"
              //color:"red"
            },
            data: [0, 0, 0, 0]
          },
          ...series_data
        ]
      };
      chart.setOption(option);
      return chart;
    }
  }

});