let value = fetch("https://jsonplaceholder.typicode.com/users/1");

value
  .then((res) => {
    console.log(res.status);
    return res.json();
  })
  .then((data) => {
    console.log(data.name);
  })
  .catch((err) => {
    console.log(err);
  });
