//n = [1, 2, 3, 4, 5];
//console.log(n);
//const x = n.map(e => e * 2);
//console.log(x);


//const n = [
    //{
    //name: "xxx",
    //age: 50,
    //},
    //{
      //  name: "yy",
    //    age:20,
  //  },
//];



//const age = n.map((e) => e.age >= 30);
//console.log(age);
//const onlyage = n.map((e) => e.age );
//console.log(onlyage);


//const n = ["Banana", "Apple", "Mango"];
//const fruit = n.filter((e) => e.includes("pp"));
//console.log(fruit)


const checkResult = new Promise((resolve, reject) => {
    const score = 85;

    if (score >= 50) {
        resolve("Passed!");
    } else {
        reject("Failed!");
    }
});

checkResult
    .then((result) => console.log(result))
    .catch((error) => console.log(error))
    .finally(() => console.log("Checking completed"));
