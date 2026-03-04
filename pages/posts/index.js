import { useEffect, useState } from "react";

export async function getServerSideProps() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await res.json();
  
  return {
    props: {
      posts: data // Now 'posts' will be available as a prop in your component
    }
  };
}

export default function Posts({posts}){

    return (
        <>
        <h1>This is the Posts page</h1>
    <ul>
        {posts.map(post => {
            return <li key={post?.id}>{post.title}</li>
        })}
    </ul>
    </>       
    )
}