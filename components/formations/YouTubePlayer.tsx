'use client'

interface YouTubePlayerProps {
  videoId: string
  title?: string
  className?: string
  autoplay?: boolean
}

export function YouTubePlayer({ videoId, title, className = '', autoplay = false }: YouTubePlayerProps) {
  const embedUrl = `https://www.youtube.com/embed/${videoId}${autoplay ? '?autoplay=1' : ''}`

  return (
    <div className={`relative rounded-lg overflow-hidden bg-gray-900 aspect-video ${className}`}>
      <iframe
        src={embedUrl}
        title={title || 'Video player'}
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
