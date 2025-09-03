const loadPost = () => {
  const url = "https://jsonplaceholder.typicode.com/posts#";
  fetch(url)
    .then((response) => response.json())
    .then((json) => displayPosts(json));
};

// {
//     "userId": 10,
//     "id": 99,
//     "title": "temporibus sit alias delectus eligendi possimus magni",
//     "body": "quo deleniti praesentium dicta non quod\naut est molestias\nmolestias et officia quis nihil\nitaque dolorem quia"
// }

const displayPosts = (posts) => {
  // get the element and empty it
  const postContainer = document.getElementById("post-container");
  postContainer.innerHTML = "";
  posts.forEach((post) => {
    // console.log(post);
    // 2 -> create the element
    const div = document.createElement("div");
    div.innerHTML = `
     <div class="post-card">
        <h1>${post.title}</h1>
        <p>
         ${post.body}
        </p>
      </div>
    `;
    // 3 -> append the child
    postContainer.appendChild(div);
  });
};

loadPost();

// const displayPosts = (posts) => {
//   //   for (i = 0; i < posts.length; i++) {
//   //     console.log(posts[i]);
//   //   }
//   //   for (let post of posts) {
//   //     console.log(post);
//   //   }
//   // 1-->  get the container
//   const postsContainer = document.getElementById("posts-container");
//   postsContainer.innerHTML = "";

//   posts.forEach((post) => {
//     // 2 create htmlk element
//     const li = document.createElement("li");
//     li.innerText = post.title;
//     // 3--> append the element
//     postsContainer.appendChild(li);
//   });
// };
