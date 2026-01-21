import * as echarts from '../../ec-canvas/echarts';

Component({
  data: {
    ects: {

    }
  },
  properties: {
    brokenDate: {
      type: Array,
      value: ['2019-10-15', '2019-15-20']
    },
    brokenData: {
      type: Array,
      value: [
        {color:"#62BB00",datas:[20, 10, 15, 10]},
        {color:"#F5A623",datas:[0, 10, 5, 10]}]
    },
  },
  methods: {
    echartInit(e) {
      this.initChart(e.detail.canvas, e.detail.width, e.detail.height);
    },
    initChart(canvas, width, height) {
      const chart = echarts.init(canvas, null, {
        width: width,
        height: height + 40
      });
      canvas.setChart(chart);
      let series_data =[]
       this.data.brokenData.map(item=>{
        series_data.push({
          type: 'line',
          color: item.color,
          data: item.datas
        })
      })
      var option = {
        color: ["#e7b779"],
        animation: true,
        grip: {
          top: 120
        },
        grid: {
          containLabel: true
        },
        xAxis: {

          type: 'category',
          axisLabel: {  //x轴字旋转
            color: "#b2b3b5"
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
          data: this.data.brokenDate,
        },
        yAxis: {
          x: 'center',
          type: 'value',
          axisLabel: {
            color: "#b2b3b5"
          },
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
          }
        },
        series: series_data
      };
      chart.setOption(option);
      return chart;
    }
  }

});