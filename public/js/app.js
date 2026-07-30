if (!localStorage.getItem("token")) {
  window.location.href = "login.html";
}

async function loadPosts() {
  const data = await apiRequest("/posts", "GET", null, true);

  const postsDiv = document.getElementById("posts");
  postsDiv.innerHTML = "";

  if (!data.success) {
    alert(data.message);
    return;
  }

 data.posts.forEach(post => {

    const firstLetter = post.user.fullName.charAt(0).toUpperCase();

    postsDiv.innerHTML += `
    <div class="post">

        <div class="post-header">

            <div class="avatar-small">
                ${firstLetter}
            </div>

            <div>
                <h3>${post.user.fullName}</h3>
                <small>${new Date(post.createdAt).toLocaleString()}</small>
            </div>

        </div>

        <div class="post-content">
            ${post.content}
        </div>

        <div class="actions">

            <button class="like" onclick="likePost('${post._id}')">
                ❤️ ${post.likes.length}
            </button>

            <button class="delete" onclick="deletePost('${post._id}')">
                🗑 Delete
            </button>

        </div>

    </div>
    `;
});
}

async function createPost() {
  const content = document.getElementById("content").value;

  if (content.trim() === "") {
    alert("Write something...");
    return;
  }

  const data = await apiRequest(
    "/posts",
    "POST",
    { content },
    true
  );

  if (data.success) {
    document.getElementById("content").value = "";
    loadPosts();
  } else {
    alert(data.message);
  }
}

async function likePost(id) {
  await apiRequest(`/posts/${id}/like`, "PUT", null, true);
  loadPosts();
}

async function deletePost(id) {
  await apiRequest(`/posts/${id}`, "DELETE", null, true);
  loadPosts();
}

loadPosts();