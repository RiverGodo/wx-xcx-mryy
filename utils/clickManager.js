let canClick = true;
let delay = 1000;

// 设置延时释放时长
function setReleaseDelay(millisecond) {
  delay = millisecond;
}

// 冻结点击
function freeze(callback) {
  if (canClick) {
    canClick = false;
  } else {
    return false;
  }
  if (typeof callback == 'function') {
    callback && callback();
  }
}

// 释放点击
function release(isImmediately = false) {
  if (isImmediately) {
    canClick = true
  } else {
    setTimeout(function () {
      canClick = true
    }, delay)
  }
}

export default {
  freeze,
  release,
  setReleaseDelay,
}