import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { closeMenu } from '../utils/appSlice'
import { useSearchParams } from 'react-router-dom'

const Watchpage = () => {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()

  const videoId = searchParams.get("v")

  useEffect(() => {
    dispatch(closeMenu())
  }, [dispatch])

  if (!videoId) return <div>No video selected ..</div>

  return (
    <div className="w-full px-4">
      <iframe
        className="w-full h-[500px] rounded-lg"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  )
}

export default Watchpage
