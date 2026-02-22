import { useState, useRef, useEffect } from 'react'
import './Presentation.css'
import { SLIDES, AUDIO_FILE, PRESENTATION_TITLE } from '../config/slides.js'

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const audioRef = useRef(null)

  // Sync slide with audio time
  useEffect(() => {
    if (!audioRef.current) return

    const handleTimeUpdate = () => {
      const time = audioRef.current.currentTime
      setCurrentTime(time)

      // Find current slide based on time
      const slideIndex = SLIDES.findIndex(
        (slide) => time >= slide.timeStart && time < slide.timeEnd
      )
      if (slideIndex !== -1 && slideIndex !== currentSlide) {
        setCurrentSlide(slideIndex)
      }
    }

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
      setCurrentSlide(0)
    }

    const audio = audioRef.current
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [currentSlide])

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        if (currentSlide < SLIDES.length - 1) {
          const nextSlide = SLIDES[currentSlide + 1]
          audioRef.current.currentTime = nextSlide.timeStart + 0.5
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (currentSlide > 0) {
          const prevSlide = SLIDES[currentSlide - 1]
          audioRef.current.currentTime = prevSlide.timeStart + 0.5
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlide])

  const slide = SLIDES[currentSlide]
  const totalDuration = SLIDES[SLIDES.length - 1].timeEnd
  const progress = (currentTime / totalDuration) * 100

  return (
    <div className="presentation">
      <audio
        ref={audioRef}
        src={AUDIO_FILE}
        onContextMenu={(e) => e.preventDefault()}
        onError={() => {
          console.warn(`Audio file not found at ${AUDIO_FILE}`)
          console.warn('Generate with: OPENAI_API_KEY=sk-... npm run generate-audio')
        }}
      />

      <div className="slide-container">
        <div className={`slide slide-${slide.id}`}>
          <h1>{slide.title}</h1>
          {slide.subtitle && <p className="subtitle">{slide.subtitle}</p>}

          <div className="slide-content">
            {slide.content && <p className="content">{slide.content}</p>}

            {slide.points && (
              <ul className="points">
                {slide.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}

            {slide.layers && (
              <div className="layers">
                {slide.layers.map((layer, i) => (
                  <div key={i} className="layer">
                    <h3>{layer.name}</h3>
                    <p>{layer.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {slide.failures && (
              <div className="failures">
                <ul>
                  {slide.failures.map((failure, i) => (
                    <li key={i}>{failure}</li>
                  ))}
                </ul>
                {slide.lesson && <p className="lesson">{slide.lesson}</p>}
              </div>
            )}

            {slide.lessons && (
              <ol className="lessons">
                {slide.lessons.map((lesson, i) => (
                  <li key={i}>{lesson}</li>
                ))}
              </ol>
            )}

            {slide.timeline && (
              <div className="timeline">
                {slide.timeline.map((item, i) => (
                  <div key={i} className="timeline-item">
                    <strong>{item.phase}:</strong> {item.goal}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="controls">
        <button
          onClick={() =>
            audioRef.current[isPlaying ? 'pause' : 'play']()
          }
          className="play-btn"
        >
          {isPlaying ? '⏸ Pause' : '▶ Play'}
        </button>

        <div className="progress">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="slide-counter">
          {currentSlide + 1} / {SLIDES.length}
        </div>
      </div>

      <div className="footer">
        <p>
          <span>← → or Space to navigate</span> •{' '}
          <span>{PRESENTATION_TITLE}</span>
        </p>
      </div>
    </div>
  )
}
