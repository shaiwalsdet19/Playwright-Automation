console.log(API_END_APP_VWO_COM); // This will cause a ReferenceError because variables declared with const are not hoisted in the same way as var.
console.log("dasda")
if (true) {
console.log("Inside if block");
}

const API_END_APP_VWO_COM = "https://app.vwo.com/login/api";
console.log(API_END_APP_VWO_COM); 