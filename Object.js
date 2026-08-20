// const tinderUser = new Object()

// const tinderUser = {}
// tinderUser.ID = "123@fgh";
// tinderUser.Name = "Bhuban";
// tinderUser.isLoggedIn = false
// tinderUser.Location = "Triveniganj"
// tinderUser.Phon_number = "90655569898"


// console.log(tinderUser)
// const regularUser = {
//   email: "thebhubannayak@gmail.com",
//   fullAddress: {
//     userName: "Bhuban1246",
//     userfirst: "Bhuban",
//     userLast: "Babu",
//     userId_code: "25423234adfg",


//   }
// }
// console.log(regularUser)


// const obj1 = { 1: "a", 2: "b" }
// const obj2 = { 3: "d", 4: "d" }

// const obj3 = { obj1, obj2 }

// console.log(obj3)

// console.log(Object.values(tinderUser));
// console.log(Object.entries(tindrUser));

// console.log(tinderUser.has0wnProperty('isLoggedIn'));

// const couese = {
//   courseName: "CTET Examination Batch",
//   price: "1999",
//   courseInstructor: "Bhuban_BAbu"
// }

$.ajax({
  url: 'https://randomuser.me/api/',
  dataType: 'json',
  success: function (data) {
    console.log(data);
  }
});

