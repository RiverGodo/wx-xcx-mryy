import SystemManager from '../../utils/systemManager.js';
Component({
  data: {
    progressThumbLeftOffset: 0,
    isPlaying: false,

    duration: 0,
    currentTime: 0,
    progress: 0,
  },
  properties: {
    title: String,
    src: String
  },
  detached() {
    this.isDestroy = true;
    this.audioCtx.stop();
    this.audioCtx.destroy();
  },
  ready() {
    let that = this;
    this.isInit = true;
    // 计算
    wx.getSystemInfo({
      success: function (res) {
        that.perRpxToPx = res.windowWidth / 750;
        that.marginRpx = 130;// 容器+时间宽度
        that.progressWidth = (750 - (130 * 2)) * that.perRpxToPx;
        that.progressMarginLeft = 130 * that.perRpxToPx;
        let progressThumbLeftOffset = -(25 * that.perRpxToPx);

        that.setData({
          progressThumbLeftOffset
        })
      }
    });

    this.audioCtx = wx.createInnerAudioContext();
    this.audioCtx.src = this.data.src;

    this.audioCtx.onError((e) => {
      console.log('error')
      this.isInit = true;
      this.audioCtx.play();
    })

    this.audioCtx.onPlay(() => {
      this.setData({
        isPlaying: true
      })
    })

    this.audioCtx.onStop(() => {
      if (this.isDestroy){
        return;
      }
      this.setData({
        isPlaying: false
      })
      this.isInit = false;
    });

    this.audioCtx.onPause(() => {
      this.setData({
        isPlaying: false
      })
    });

    this.audioCtx.onEnded(() => {
      let progressThumbLeftOffset = -(25 * that.perRpxToPx);
      this.audioCtx.seek(0);
      this.setData({
        progressThumbLeftOffset,
        isPlaying: false,
        progress: 0,
        currentTime: 0,
      })
    });

    this.audioCtx.onTimeUpdate((e) => {
      if (this.isDestroy) {
        return;
      }
      // if (this.isInit) {
      //   this.isInit = false;
      //   let duration = this.audioCtx.duration;
      //   let currentTime = this.audioCtx.currentTime;
      //   this.setData({
      //     duration,
      //     currentTime,
      //   })
      //   this.audioCtx.stop();
      //   return;
      // }
      if (!this.isDraging) {
        let duration = this.audioCtx.duration;
        let currentTime = this.audioCtx.currentTime;
        let progress = currentTime / duration * 100;
        let progressThumbLeftOffset = this.progressWidth * currentTime / duration - (25 * this.perRpxToPx)
        this.setData({
          duration,
          currentTime,
          progress,
          progressThumbLeftOffset
        })
      }
    })

    // this.audioCtx.play();

    // setTimeout(() => {
    //   if (!this.isDestroy) {
    //     this.audioCtx.play();
    //     setTimeout(() => {
    //       this.audioCtx.stop();
    //       this.isInit = false;
    //     },3000);
    //   }
    // }, 500)
  },
  methods: {
    // 开始拖动
    handleTouchStart: function (e) {
      // if (this.isInit) {
      //   return;
      // }
      this.startX = e.changedTouches[0].pageX;
      this.isDraging = true;
    },
    handleTouchMove: function (e) {
      // if (this.isInit) {
      //   return;
      // }
      this.X = e.changedTouches[0].pageX;
      let left = (this.X - this.progressMarginLeft);
      let percent = (left / this.progressWidth);
      if (percent > 1) {
        percent = 1;
      }
      if (percent < 0) {
        percent = 0;
      }

      let progressThumbLeftOffset = this.progressWidth * percent - (25 * this.perRpxToPx)
      let currentTime = this.data.duration * percent;
      this.setData({
        currentTime,
        progressThumbLeftOffset
      })
    },
    // 控制进度条
    handleTouchEnd: function (e) {
      // if (this.isInit) {
      //   return;
      // }
      this.endX = e.changedTouches[0].pageX;
      if (Math.abs(this.endX - this.startX) < 10) {
        if (this.data.isPlaying) {
          this.audioCtx.pause();
        } else {
          this.audioCtx.play();
        }
      } else {
        let left = (this.endX - this.progressMarginLeft);
        let percent = (left / this.progressWidth);
        if (percent > 1) {
          percent = 1;
        }
        if (percent < 0) {
          percent = 0;
        }
        this.audioCtx.seek(this.data.duration * percent);
      }
      this.isDraging = false;
    },
  }
})