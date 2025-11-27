import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts, removePost } from '../Store/PostListStore';
import "./PostList.css"

const PostList = () => {
  // Redux hooks
  const dispatch = useDispatch();
  const posts = useSelector(state => state.posts.allposts);
  const status = useSelector(state => state.posts.status);
  const error = useSelector(state => state.posts.error);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const postsToPage = 6;
  const [Loading, setLoading] = useState(true);

  // Calculate current posts
  const indexOfLastPost = currentPage * postsToPage;
  const indexOfFirstPost = indexOfLastPost - postsToPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  // Fetch posts on component mount
  useEffect(() => {
    dispatch(fetchPosts());
    const timer = setTimeout(() => setLoading(false), 5000);
    return () => clearTimeout(timer);
  }, [dispatch]);

  // Handle remove post button click
  const handleRemoveBtn = (index) => {
    const globalIndex = indexOfFirstPost + index;
    dispatch(removePost(globalIndex));
  }

  // Pagination
  const paginatePost = pageNumber => setCurrentPage(pageNumber);
  const totalPages = Math.ceil(posts.length / postsToPage);


  // Loading and error states
  if (Loading || status === 'loading') return <p className='loading'> Loading...</p>
  if (status === 'failed') return <p className='error'> Error: {error}</p>
  return (
    <div>
      <div className="posts-container">
        <h2 className='title'>Posts - Page {currentPage}</h2>
        <div className="card-grid">
          {currentPosts.map((post, index) => (
            <div className="card" key={post.id}>
              <button className='close-btn' onClick={() => handleRemoveBtn(index)}>
                &times;
              </button>
              <h4>{post.title}</h4>
              <p>{post.body}</p>
              <img src="https://plus.unsplash.com/premium_photo-1664297543985-a0cef55975fd?q=80&w=896&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="test-image" className='test-image' />

            </div>
          ))}
        </div>

        {/* Pagination controls */}

        <div className="pagination-page">
          {Array.from({ length: totalPages }, (_, i) => (
            <button key={i}
              onClick={() => paginatePost(i + 1)}
              className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PostList
