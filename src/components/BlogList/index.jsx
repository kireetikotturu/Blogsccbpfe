// Write your code here
import {useState, useEffect} from 'react'
import {PulseLoader} from 'react-spinners'
import BlogItem from '../BlogItem'

const BlogList = () => {
  const [blogList, setBlogList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const getBlogsData = async () => {
      const url = 'https://apis.ccbp.in/blogs'
      const response = await fetch(url)
      const data = await response.json()
      const updatedData = data.map(blog => ({
        id: blog.id,
        title: blog.title,
        imageUrl: blog.image_url,
        avatarUrl: blog.avatar_url,
        author: blog.author,
        topic: blog.topic,
      }))
      setBlogList(updatedData)
      setIsLoading(false)
    }
    getBlogsData()
  }, [])

  return (
    <div className="blogs-list-container">
      {isLoading ? (
        <div data-testid="loader">
          <PulseLoader />
        </div>
      ) : (
        <ul className="blogs-list">
          {blogList.map(blog => (
            <BlogItem key={blog.id} blogItemDetails={blog} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default BlogList
