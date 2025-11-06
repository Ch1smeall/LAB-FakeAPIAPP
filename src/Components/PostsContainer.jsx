import PostCard from "./PostCard";

export default function PostsContainer(props) {
  const posts = props.posts;

  // make post cards
  const postCards = [];
  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    postCards.push(
      <PostCard key={post.id} title={post.title} body={post.body} />
    );
  }

  return (
    <div>
      <h1>All Posts</h1>
      {postCards}
    </div>
  );
}
