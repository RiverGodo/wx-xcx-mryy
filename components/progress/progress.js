//获取应用实例
var app = getApp()

var interval;
var varName;
var ctx =""
// var radius = 12
Component({
  properties: {
    //canvasArc基本配置 radius圆半径 line_width线条宽度
    canvasArc: {
      type: Object,
      value:{
        radius:7,
        line_width:3
      }
    },
    //进度百分之几
    plan: {
      type: Number,
      value:0.3
    },
    //节点id
    elementId: {
      type: String
    },
  },
  ready: function (e) {
    console.log(this.data.elementId)
    //创建节点选择器
    var query = wx.createSelectorQuery();
    //根据传来的节点id获取到节点的宽高，从而居中确定园的中心坐标
    query.select("."+this.data.elementId).boundingClientRect()
    query.exec( (res)=> {
      console.log(res)
      let width=res[0]?res[0].width:18;
      let height=res[0]?res[0].height:18;
      //res就是 所有标签为mjltest的元素的信息 的数组
      this.circleInit(width/2,height/2);
    })
    
  },
  methods: {
    circleInit:function(_x,_y){
      ctx = wx.createCanvasContext('canvasArcCir', this);
      //创建并返回绘图上下文context对象。
      var cxt_arc = wx.createCanvasContext('canvasCircle', this);
      cxt_arc.setLineWidth(this.data.canvasArc.line_width); //设置线条的宽度
      cxt_arc.setStrokeStyle('#e7e7f1');//描边的颜色，默认颜色为 black
      cxt_arc.setLineCap('round');  //设置线条的端点样式
      cxt_arc.beginPath();
      cxt_arc.arc(_x, _y, this.data.canvasArc.radius, 0, 2 * Math.PI, false);//圆心的xy坐标 半径 起始弧度 终止弧度 
      cxt_arc.stroke();
      cxt_arc.draw();
      this.drawCircle(_x, _y)
    },
    drawCircle: function (_x, _y) {
      clearInterval(varName);
      let that = this
      function drawArc(s, e) {
        ctx.setFillStyle('white');
        ctx.clearRect(0, 0, 200, 200);
        ctx.draw();
        var x = 0, y = 0;
        ctx.setLineWidth(that.data.canvasArc.line_width);
        ctx.setStrokeStyle('#f3b85c');
        // ctx.setLineCap('round');
        ctx.beginPath();
        ctx.arc(_x, _y, that.data.canvasArc.radius, s, e, false);
        ctx.stroke()
        ctx.draw()
      }
      drawArc(1.5 * Math.PI, 2 * Math.PI *this.data.plan  + 1.5 * Math.PI)
    }
  },

})