let myPromise = new Promise((resolve, reject) => {
  let a = 13;
  if (a % 2 == 0) {
    resolve("even");
  } else {
    reject("odd");
  }
});

myPromise
  .then((value) => {
    console.log(value);
  })
  .catch((err) => {
    console.log(err);
  });
