// Write your code here
import {useParams} from 'react-router-dom'
import {useState, useEffect} from 'react'
import {PulseLoader} from 'react-spinners'
import './index.css'

const BlogItemDetails = () => {
  const [userDetails, setUserDetails] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const {id} = useParams()

  useEffect(() => {
    const fetchBlogDetails = async () => {
      const url = `https://apis.ccbp.in/blogs/${id}`
      const response = await fetch(url)
      const data = await response.json()
      const updatedData = {
        id: data.id,
        title: data.title,
        imageUrl: data.image_url,
        avatarUrl: data.avatar_url,
        author: data.author,
        content: data.content,
      }
      setUserDetails(updatedData)
      setIsLoading(false)
    }
    fetchBlogDetails()
  }, [id])
  const {title, imageUrl, avatarUrl, author, content} = userDetails
  return (
    <div>
      {isLoading ? (
        <div data-testid="loader">
          <PulseLoader />
        </div>
      ) : (
        <div className="blog-container">
          <div className="blog-info">
            <h1 className="blog-details-title">{title}</h1>
            <div className="author-details">
              <img className="author-pic" alt={`author`} src={avatarUrl} />
              <p className="blog-author-name">{author}</p>
            </div>
            <img className="blog-image" alt={`image`} src={imageUrl} />
            <p className="blog-content">{content}</p>
          </div>
        </div>
      )}
    </div>
  )
}
export default BlogItemDetails
