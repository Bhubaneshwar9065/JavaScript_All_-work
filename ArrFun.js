// const marval_heros = ["IronMan", "CaptainAmerica", "Thor", "Hulk", "BlackWidow"];
// const dc_heros = ["Batman", "Superman", "WonderWoman", "Flash", "Aquaman"];


// marval_heros.push(...dc_heros);

// console.log(marval_heros);
// // console.log(marval_heros.slice(2, 6));
// console.log(marval_heros[5][2])

// let another_Array = [1, 2, 5, 4, [6, 7, 8, 9], 10, 11, [5, 9, 7[12, 15]]];

// const real_another_array = another_Array.flat(Infinity);
// console.log(real_another_array);
// console.log


// console.log(Array.isArray("Bhuban"))
// console.log(Array.from("Bhuban"))
// console.log(Array.from({ name: "Bhuban" }))  // interesting

// let score1 = 100
// let score2 = 200
// let score3 = 300

// console.log(Array.of(score1, score2, score3))

const JsUser = {
  name: "Bhuban",
  age: 24,
  skill: "JavaScript",
  hobby: "Reading Books",
  location: "Raipur",
  email: "thebhubannayak@gamil.com",
  idsLoggedIn: false,
  astLoginDays: ["Manday", "tuesday"]

}

console.log(JsUser.name)
console.log(JsUser["name"])
console.log(JsUser["Full name"])


// Object.freeze(JsUser)
JsUser.name = "Nayak"
console.log(JsUser.name)


JsUser.greeting = function () {
  console.log("HEllo Bhuban");
}

JsUser.greetingTwo = function () {
  console.log(`HEllo Bhuban, ${this.name}`);

}

console.log(JsUser.greeting())
console.log(JsUser.greetingTwo())

