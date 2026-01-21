# 图书每日英语微信小程序

一个功能完善的英语学习类微信小程序，提供英语练习、考试、学习计划、错题本、生词本等全方位学习功能。

## 📋 项目简介

本项目是一个基于微信小程序开发的英语学习平台，旨在为用户提供便捷的英语学习体验。小程序集成了练习、考试、学习记录、产品购买等多种功能模块。

## ✨ 主要功能

### 🏠 首页
- 轮播图展示
- 产品/专栏推荐
- 快速入口导航

### 📚 学习模块
- **学习计划**：制定和管理个人学习计划
- **学习记录**：查看历史学习记录和统计
- **错题本**：自动收集错题，支持专项练习
- **生词本**：记录和管理生词
- **练习系统**：支持专项练习和套题练习
- **考试系统**：在线考试，支持自适应考试
- **考试分析**：详细的考试结果分析和报告
- **评估图表**：可视化学习数据展示

### 🛒 商城模块
- **产品展示**：视频课程、图文课程等产品浏览
- **产品详情**：详细的产品介绍和购买
- **会员系统**：会员权益和会员购买
- **优惠券**：优惠券管理和使用
- **兑换中心**：积分兑换课程
- **我的套餐**：查看已购买的套餐
- **我的增值服务**：查看增值服务

### 👤 个人中心
- **用户信息**：个人信息编辑和管理
- **我的文章**：个人文章管理
- **学习统计**：学习数据统计和展示
- **设置**：应用设置和配置

### 📊 其他功能
- **专栏**：专栏文章浏览和订阅
- **评论系统**：产品评论和互动
- **分享功能**：内容分享到微信
- **授权登录**：微信授权登录
- **手机绑定**：手机号绑定功能

## 🛠 技术栈

- **框架**：微信小程序原生框架
- **图表库**：ECharts（用于数据可视化）
- **数据统计**：TalkingData
- **网络请求**：基于 Promise 的 API 封装
- **状态管理**：全局数据管理（globalData）
- **工具库**：
  - Token 管理（tokenManager）
  - 用户管理（userManager）
  - 系统管理（systemManager）
  - OSS 文件上传（ossHelper）
  - 分享助手（shareHelper）

## 📁 项目结构

```
xgkj-tl-wx-xcx-mryy/
├── api/                    # API 接口定义
│   └── api.js             # 接口封装
├── app.js                 # 小程序入口文件
├── app.json               # 小程序全局配置
├── app.wxss               # 全局样式
├── common/                # 公共工具函数
│   ├── datetimeConverter.wxs  # 日期时间转换
│   ├── fromConverter.wxs     # 来源转换
│   └── numConverter.wxs      # 数字转换
├── components/            # 自定义组件
│   ├── analysis*         # 题目解析相关组件
│   ├── audio*            # 音频控制组件
│   ├── chart*            # 图表组件
│   ├── exam*             # 考试相关组件
│   ├── fillingBlank/     # 填空题组件
│   ├── multipleSelection/ # 多选题组件
│   ├── singleSelection/  # 单选题组件
│   └── ...               # 其他业务组件
├── ec-canvas/            # ECharts 图表组件
├── images/               # 图片资源
├── pages/                # 页面目录
│   ├── newindex/         # 首页
│   ├── study/            # 学习页
│   ├── index/            # 商城页
│   ├── mine/             # 我的页
│   ├── exam*/            # 考试相关页面
│   ├── product*/         # 产品相关页面
│   └── ...               # 其他页面
├── utils/                # 工具函数
│   ├── base.js           # 基础工具函数
│   ├── tokenManager.js   # Token 管理
│   ├── userManager.js    # 用户管理
│   ├── systemManager.js  # 系统管理
│   ├── ossHelper.js      # OSS 文件上传
│   └── ...               # 其他工具
├── project.config.json   # 项目配置
└── sitemap.json          # 站点地图配置
```

## 🚀 开发说明

### 环境要求
- 微信开发者工具
- Node.js（如需要）

### 安装步骤
1. 使用微信开发者工具打开项目
2. 配置 `project.config.json` 中的 AppID
3. 检查 `api/api.js` 中的接口地址配置
4. 运行项目

### 配置说明
- **AppID**：在 `project.config.json` 中配置
- **API 地址**：在 `api/api.js` 中配置 `baseURL`
- **TabBar**：在 `app.json` 中配置底部导航栏

## 📝 主要页面说明

### TabBar 页面
- **首页** (`pages/newindex/newindex`)：小程序首页
- **学习** (`pages/study/study`)：学习功能入口
- **商城** (`pages/index/index`)：产品商城
- **我的** (`pages/mine/mine`)：个人中心

### 核心功能页面
- **考试相关**：
  - `pages/exam/exam` - 考试/练习页面
  - `pages/examSingle/examSingle` - 单题练习
  - `pages/examResult/examResult` - 考试结果
  - `pages/examAnalysis/examAnalysis` - 考试分析
  - `pages/adaptiveExam/adaptiveExam` - 自适应考试
  - `pages/adaptiveReport/adaptiveReport` - 自适应报告

- **学习相关**：
  - `pages/studyPlan/studyPlan` - 学习计划
  - `pages/studyRecord/studyRecord` - 学习记录
  - `pages/historystudy/historystudy` - 历史学习
  - `pages/wrongQuestionBook/wrongQuestionBook` - 错题本
  - `pages/wrongDetail/wrongDetail` - 错题详情
  - `pages/newWordBook/newWordBook` - 生词本

- **产品相关**：
  - `pages/product/product` - 产品详情
  - `pages/productHome/productHome` - 产品首页
  - `pages/buyProduct/buyProduct` - 购买产品
  - `pages/member/member` - 会员中心
  - `pages/myCoupon/myCoupon` - 我的优惠券
  - `pages/exchange/exchange` - 兑换中心

## 🔧 组件说明

### 题目组件
- `singleSelection` - 单选题
- `multipleSelection` - 多选题
- `fillingBlank` - 填空题
- `examSimpleQuestion` - 简答题
- `examMultipleQuestion` - 多选题（考试模式）

### 解析组件
- `analysisSingleSelection` - 单选题解析
- `analysisMultipleSelection` - 多选题解析
- `analysisFillingBlank` - 填空题解析
- `analysisSimpleQuestion` - 简答题解析
- `analysisMultipleQuestion` - 多选题解析（分析模式）

### 图表组件
- `chartBrokenLine` - 折线图
- `chartLine` - 线性图
- `chartPie` - 饼图
- `chartRadar` - 雷达图
- `chartGunter` - 甘特图

## 📌 注意事项

1. **接口地址**：开发前请确认 `api/api.js` 中的接口地址是否正确
2. **AppID**：需要配置正确的微信小程序 AppID
3. **权限配置**：部分功能需要用户授权（如用户信息、手机号等）
4. **版本管理**：项目使用版本检查机制，注意版本更新逻辑
5. **数据统计**：集成了 TalkingData 数据统计，注意隐私合规

## 👥 作者

- **wsq** - 924384288@qq.com （需要后端代码请联系我）

## ☕ 支持作者

如果这个项目对你有帮助，请作者喝杯奶茶吧！

![打赏二维码](https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png)