// fetch("https://jsonplaceholder.typicode.com/todos/1")
//   .then((response) => response.json())
//   .then((data) => console.log(data));
// fetch bujhjar way
// fetch = “ডেটা আনো/পাঠাও”

// .then(response => response.json()) = “ডেটা কে JSON আকারে পড়ো”

// .then(data => console.log(data)) = “ডেটা ব্যবহার করো (এখানে শুধু দেখাচ্ছি)”
//   .then((response) => response.json())
//   .then((json) => console.log(json));

const loadData = () => {
  fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => response.json())
    .then((data) => console.log(data));
};
// const loadPost = () => {
//   const url = "https://jsonplaceholder.typicode.com/posts#";
//   fetch(url)
//     .then((response) => response.json())
//     .then((json) => displayPost(json));
// };

// const displayPost = (posts) => {
//   posts.forEach((post) => {
//     console.log(post);
//   });
// };

// const person = {
//   name: "dalim",
//   age: 30,
//   isRich: false,
//   money: 43000,
//   friends: ["alim", "kalim", "chalim"],
// };
// console.log(person, typeof person);

// // JSON --> js object with Notation
// // JSON.stringify --> convert object to JSON
// // JSON.parse --> convert JSON to object
// JSON হলো ডেটা লেখার একটা স্টাইল বা ফরম্যাট।
// এটা দিয়ে আমরা তথ্য (ডেটা) সাজিয়ে রাখি, যাতে মানুষও পড়তে পারে আর কম্পিউটারও বুঝতে পারে।

// const personJson = JSON.stringify(person);
// console.log(personJson, typeof personJson);

// const parseJson = JSON.parse(personJson);
// console.log(parseJson, typeof parseJson);
