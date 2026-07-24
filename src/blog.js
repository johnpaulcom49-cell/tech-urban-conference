const statusText = document.getElementById("status");
const postsContainer = document.getElementById("postsContainer");

function getPosts() {
  fetch("https://dummyjson.com/posts")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      showPosts(data.posts);
    })
    .catch(function (error) {
      statusText.textContent = "Something went wrong while loading posts.";
    });
}

function showPosts(posts) {
  statusText.textContent = posts.length + " posts found";

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];

    const card = document.createElement("div");
    card.className = "border border-black p-4";

    const title = document.createElement("h2");
    title.className = "font-bold mb-2";
    title.textContent = post.title;

    const body = document.createElement("p");
    body.className = "text-sm mb-4";
    body.textContent = post.body;

    const footer = document.createElement("div");
    footer.className = "flex justify-between items-center text-sm";

    const idLabel = document.createElement("span");
    idLabel.textContent = "Post #" + post.id;

    const readButton = document.createElement("button");
    readButton.className = "border border-black px-3 py-1";
    readButton.textContent = "Read story";

    footer.appendChild(idLabel);
    footer.appendChild(readButton);

    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(footer);

    postsContainer.appendChild(card);
  }
}

getPosts();