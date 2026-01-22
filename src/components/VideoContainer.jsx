import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import YOUTUBE_API from '../utils/constants'
import VideoCard from './VideoCard'

const VideoContainer = () => {
  const [videos, setVideos] = useState([])

  useEffect(() => {
    getVideos()
  }, [])

  const getVideos = async () => {
    try {
      const res = await fetch(YOUTUBE_API)
      const data = await res.json()
      setVideos(data.items)
    } catch (error) {
      console.error("Error fetching videos:", error)
    }
  }

  return (
    <div className="flex flex-wrap">
      {videos.map((video) => (
        <Link
          key={video.id}
          to={`/watch?v=${video.id}`}
        >
          <VideoCard info={video} />
        </Link>
      ))}
    </div>
  )
}

export default VideoContainer
