import * as echarts from '../../ec-canvas/echarts';

Component({
  data: {
    ect: {

    }
  },
  properties: {
    level : {
      type: Number,
      value:30
    },
    leadRank : {
      type: String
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
      let num = parseInt(this.data.level/5)-2
      let max_range =17 //x轴坐标长度-1
      if(num<=0){
        num=0
      }else if(num>=max_range){
        num=max_range
      }
      let data_index =num //范围在0-17之间
      canvas.setChart(chart);
      var option = {
        color: ["#f38554"],
        animation: true,
        grid: {
          containLabel: true
        },
        tooltip: {
          show: true,
          trigger: 'axis',  //触发方式
          axisPointer: {
            lineStyle: {     //线条样式
              color: "#f16b31",
              width: 1
            }
          },
          backgroundColor: '#f16b31',//背景颜色（此时为默认色）
          padding: [5, 5, 3, 5],    // [5, 10, 15, 20] 内边距
          formatter: '恭喜你超越了\n全省'+this.data.leadRank,//文字
          position: function (point) {
            return [point[0] - 45-(data_index>7?data_index:-data_index-15), '3%'];  //位置
          }
        },
        xAxis: {
          type: 'category',
          axisLabel: {  //x轴字旋转
            color: "#b2b3b5",
            interval: 0,
            rotate: 90
          },
          axisPointer: {
            show: true
          },
          axisLine: {
            show: false
          },
          axisTick: {
            show: false,
          },
          boundaryGap: false,
          data: ['10-15', '15-20', '20-25', '25-30', '30-35', '35-40', '40-45', '45-50','50-55', '55-60', '60-65', '65-70','70-75', '75-80','80-85', '85-90', '90-95', '95-100'],
        },
        yAxis: {
          x: 'center',
          type: 'value',
          splitNumber:8,
          splitLine: {
            lineStyle: {
              color: "#f7f4f5",
              type: 'solid'
            }
          },
          axisLine: {
            show: false
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: false,
          },
        },
        series: [{
          name: 'A',
          type: 'line',
          smooth: true,
          areaStyle: {
            opacity: 0.9,
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [{
                offset: data_index/max_range-(data_index==max_range?0.001:0), color: '#fce8df' // 0% 处的颜色
              }, {
                offset: (data_index/max_range)+(data_index==max_range?0:0.01), color: '#eeeeef' // 100% 处的颜色
              }],
              global: false // 缺省为 false
            }
          },
          data: [1523, 4907, 13143, 27189, 42024, 70228, 96006, 119134, 126954, 129795, 118852, 96345, 65038,42137,28137,17245,8764, 586]
        }]
         
         
         
         
         
         
         
         
         
      
        

      };

      chart.setOption(option);
      setTimeout(function () {
        chart.dispatchAction({
          type: 'showTip',
          seriesIndex: 0,  // 显示第几个series
          dataIndex:data_index // 显示第几个数据
        });
      })
      return chart;
    }
  }

});