import * as echarts from '../../ec-canvas/echarts';

Component({
  data: {
    ec: {
    },
  },
  properties: {
    pieValue: {
      type: Number,
      value: 10,
    },
    mychartPie: {
      type: String,
      value: "mychart_pie",
    },
    centerFontSize: {
      type: Number,
      value: 20,
    }
  },
  methods: {
    echartInit(e) {
      this.initChart(e.detail.canvas, e.detail.width, e.detail.height);
    },
    initChart(canvas, width, height) {
      const chart = echarts.init(canvas, null, {
        width: width,
        height: height+20
      });
      canvas.setChart(chart);

      var option = {
        backgroundColor: "#ffffff",
        color: ["#e8e9eb", "#f6a625"],
        animation: true,
        // animationThreshold:false,
        // animationDuration: function (idx) {
        //   // 越往后的数据延迟越大
        //   return idx * 1000;
        // },
        legend:{
          top:0,
          right:0
        },
        grid:{
          top:0,
          right:0
        },
       
        series: [{
          type: 'pie',
          center: ['50%', '50%'],
          radius: ['50%', '70%'],
          label: {
            normal: {
              padding: [5, 0, 0, 0], //中间文字位置
              show: true,
              position: 'center',
              formatter: this.data.pieValue + '%',
              textStyle: {
                fontWeight: 'normal',
                fontSize: 25,
                color: '#4b4b4b'
              }
            },
            distance: 100,
          },
          data: [{
            value: 100 - this.data.pieValue
          }, {
            value: this.data.pieValue==0?0.01:this.data.pieValue //解决为0时中间为黄色的bug
          }
          ],
          itemStyle: {
            emphasis: {
              shadowBlur: 10,
              shadowOffsetX: 10,
              shadowColor: 'rgba(255, 2, 2, 1)'
            }
          }
        }]
      };

      chart.setOption(option);
      return chart;
    }
  }

});