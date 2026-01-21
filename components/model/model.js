
Component({
  data: {
    
  },
  properties: {
    imgSrc:{
      type: String,
      value: "https://sfile.tl100.com/yytfk/wxa/images/model/m1.png",
    },
    topIcon: {
      type: String,
      value: "",
    },
    isShow:{
      type: Boolean,
      value: false,
    },
    btnCount: {
      type: String,
      value: "2",
    },
    isShowClose:{
      type: Boolean,
      value: true,
    },
  },
  methods:{
    closeModel(){
      this.triggerEvent('closeModel')
    }
  }
});