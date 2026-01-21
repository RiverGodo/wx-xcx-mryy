import * as echarts from '../../ec-canvas/echarts';
Component({
    data: {
        ec: {
        }
      },
      properties: {
        raderData: {
          type: Object,
          value:[10,30,50,20,10]
        },
      },
    methods: {
        echartInit (e) {
          this.initChart(e.detail.canvas, e.detail.width, e.detail.height);    
          },
        initChart(canvas, width, height) {
            let max_value =Math.max.apply( Math, this.data.raderData );
            max_value=max_value>50?100:80
            const chart = echarts.init(canvas, null, {
              width: width*7/10,
              height: height*7/10
            });
            canvas.setChart(chart);
          
            var option = {
              backgroundColor: "#ffffff",
              color: ["#37A2DA", "#FF9F7F"],
              tooltip: {},
              animation: true,
              // animationThreshold:true,
              // animationDuration: function (idx) {
              //   // 越往后的数据延迟越大
              //   return idx * 500;
              // },
              xAxis: {
                show: false
              },
              yAxis: {
                show: false
              },
              radar: {
                center: ['70%', '80%'], //位置
                // shape: 'circle',
                indicator: [{
                  name: '主旨大意',
                  max: max_value
                },
                {
                  name: '细节理解',
                  max: max_value
                },
                {
                  name: '推理判断',
                  max: max_value
                },
                {
                  name: '词义猜测 ',
                  max: max_value
                },
                {
                  name: '七选五',
                  max: max_value
                },
                ],
                splitNumber: 4, //指示器轴的分割段数
                name: {
                  fontStyle:"normal",
                  fontWeight:800,
                  fontSize: 13,
                  color: '#949597', // 文字颜色  
                },
                splitArea: {
                  areaStyle: {
                    color: ['#ffe5c7',
                      '#fff0d9', '#fef5e4',
                      '#fefdf1'
                    ], //圆环颜色
                    // shadowColor: 'aqua', // 圆颜色
                    // shadowBlur: 8
                  }
                },
                axisLine: {
                  lineStyle: {
                    type: 'dashed',
                    color: '#ecac45' // 分割线
                  }
                },
                splitLine: {
                  lineStyle: {
                    color: '#ecac45' //分隔线颜色
                  }
                }
              },
              series: [{
                name: '预算 vs 开销',
                type: 'radar',
                data: [{
                  value: this.data.raderData,
                  name: '预算'
                },
                ],
                symbolSize:6,
                itemStyle: {
                  color: "#f3a829",
                  borderWidth:2
                },
                lineStyle:{
                  color:"#f3a829"
                },
                areaStyle: {
                  normal: {
                    color: 'rgba(251, 218, 164, 0.8)' // 选择区域颜色
                  }
                }
              }]
            };
          
            chart.setOption(option);
            return chart;
          }
    }

    });