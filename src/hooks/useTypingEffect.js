import { useEffect, useState } from 'react'

/**
 * Cycles through an array of phrases with a typewriter effect:
 * types a phrase out, pauses, deletes it, then moves to the next.
 */
export function useTypingEffect(
  phrases,
  { typingSpeed = 90, deletingSpeed = 45, pauseDuration = 1500 } = {}
) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) {
      // Skip the animation entirely; just show the first phrase.
      setText(phrases[0])
      return
    }

    const currentPhrase = phrases[phraseIndex]
    let timeout

    if (!isDeleting && text === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setPhraseIndex((prev) => (prev + 1) % phrases.length)
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentPhrase.slice(0, prev.length - 1)
              : currentPhrase.slice(0, prev.length + 1)
          )
        },
        isDeleting ? deletingSpeed : typingSpeed
      )
    }

    return () => clearTimeout(timeout)
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration])

  return text
}
