export default function PostForm({ newPost, handleChange, handleSubmit }) {
  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Post title"
        value={newPost.title}
        onChange={handleChange}
        required
      />
      <br/>
      <textarea
        name="body"
        placeholder="Post body"
        value={newPost.body}
        onChange={handleChange}
        required
      ></textarea>
      <br/>
      <button type="submit">Post</button>
    </form>
  );
}
