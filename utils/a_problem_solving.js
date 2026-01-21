//方案一键答完题
import * as api from '../api/api.js';
const scheme_id = 1;
const scheme_user_id = 148;
const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJ4Z2tqIiwidXNlcl9pZCI6IjEyMDM3MCIsImV4cCI6MTU3NzYxNDE4MDMxNiwicm9sZV9pZCI6MCwiZGF0YSI6eyJ1c2VyX2lkIjoiMTIwMzcwIiwicm9sZV9pZCI6MH19.jX4zNDWy-kn43-_wd46bUmpJY_I7Ggl7M8ozG9O0Oj8"
function akey(){
     api.getUserSchemeInfo({
          scheme_user_id: scheme_user_id, //用户方案id	
          scheme_id: scheme_id,//方案id	
     }).then(res => {
     
          //替换掉所有的标签
          res.point_list.map(item => {
               item.question_list.map(e => {
                    if (e.is_answer == 0) {
                         addSchemeQuestionAnswers(e.user_question_id)
                    }
               })
          })
     
     }).catch((e) => {
          wx.hideLoading();
     })
}


function addSchemeQuestionAnswers(_user_question_id) {
     api.addSchemeQuestionAnswers({
          token: token,
          question_answer_list: [{
               answer: `[]`,
               answer_result: 0,
               user_question_id: _user_question_id,
               answer_time: 1050
          }],
     }).then(res => {
          wx.redirectTo({
               url: `../examResult/examResult?status=1&type=2&object_id=${this.data.object_id}&user_question_id=${this.data.user_question_id}`
          })
     })
}
export {
     akey
}