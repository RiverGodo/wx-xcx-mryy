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
    src: String
  },
  detached() {
    this.isDestroy = true
    this.audioCtx.destroy();
  },
  ready() {
    this.isIniting = true;

    this.perRpxToPx = SystemManager.getPerRpxToPx();
    this.marginRpx = 100;// 容器+时间宽度
    this.progressWidth = (750 - (this.marginRpx * 2)) * this.perRpxToPx;
    this.progressMarginLeft = this.marginRpx * this.perRpxToPx;

    this.setData({
      progressThumbLeftOffset: -(20 * this.perRpxToPx)
    })

    this.audioCtx = wx.createInnerAudioContext();
    this.audioCtx.src = this.data.src;

    this.audioCtx.onError((e) => {
      // 如果失败重新初始化
      this.isIniting = true;
      this.audioCtx.play();
    })

    this.audioCtx.onPlay(() => {
      // 播放
      this.setData({
        isPlaying: true
      })
    })

    this.audioCtx.onStop(() => {
      // 停止
      if (this.isDestroy) {
        return;
      }
      this.setData({
        isPlaying: false
      })
      this.isIniting = false;
    });

    this.audioCtx.onPause(() => {
      // 暂停
      this.setData({
        isPlaying: false
      })
    });

    this.audioCtx.onEnded(() => {
      // 播放完成
      this.audioCtx.seek(0);
      this.setData({
        progressThumbLeftOffset: -(20 * this.perRpxToPx),
        isPlaying: false,
        progress: 0,
        currentTime: 0,
      })
    });

    this.audioCtx.onTimeUpdate((e) => {
      let duration = this.audioCtx.duration;
      let currentTime = this.audioCtx.currentTime;
      if (this.isDestroy) {
        return;
      }
      // if (this.isIniting) {
      //   this.isIniting = false;
      //   this.setData({
      //     duration,
      //     currentTime,
      //   })
      //   this.audioCtx.stop();
      //   return;
      // }
      if (!this.isDraging) {
        let progress = currentTime / duration * 100;
        let progressThumbLeftOffset = this.progressWidth * currentTime / duration - (20 * this.perRpxToPx)
        this.setData({
          duration,
          currentTime,
          progress,
          progressThumbLeftOffset
        })
      }
    })
    let autoplay = SystemManager.getIsConnected() ? SystemManager.getNetworkType() == 'wifi' ? true : false : false;
    if (autoplay) {
      this.audioCtx.play();
    }
  },
  methods: {
    // 开始拖动
    handleTouchStart: function (e) {
      // if (this.isIniting) {
      //   return;
      // }
      this.startX = e.changedTouches[0].pageX;
      this.isDraging = true;
    },
    handleTouchMove: function (e) {
      // if (this.isIniting) {
      //   return;
      // }
      let left = (e.changedTouches[0].pageX - this.progressMarginLeft);
      let percent = (left / this.progressWidth);
      if (percent > 1) {
        percent = 1;
      }
      if (percent < 0) {
        percent = 0;
      }

      let progressThumbLeftOffset = this.progressWidth * percent - (20 * this.perRpxToPx)
      let currentTime = this.data.duration * percent;
      this.setData({
        currentTime,
        progressThumbLeftOffset
      })
    },
    // 控制进度条
    handleTouchEnd: function (e) {
      // if (this.isIniting) {
      //   return;
      // }
      let left = (e.changedTouches[0].pageX - this.progressMarginLeft);
      let percent = (left / this.progressWidth);
      if (percent > 1) {
        percent = 1;
      }
      if (percent < 0) {
        percent = 0;
      }
      this.audioCtx.seek(this.data.duration * percent);

      this.isDraging = false;
    },
    handlePlayAudio() {
      // if (this.isIniting) {
      //   return;
      // }
      if (!this.data.isPlaying) {
        this.audioCtx.play();
      } else {
        this.audioCtx.pause();
      }
    },
    handleControlSpeed: function (e) {
      // if (this.isIniting) {
      //   return;
      // }
      this.audioCtx.pause();
      if (e.currentTarget.dataset.type == '-1') {
        // 后退
        this.audioCtx.seek(parseInt(this.data.currentTime) - 15)
      } else {
        // 快进
        this.audioCtx.seek(parseInt(this.data.currentTime) + 15)
      }
      this.audioCtx.play();
    }
  }
})
