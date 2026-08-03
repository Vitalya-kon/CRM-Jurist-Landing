'use client'

import { useEffect, useState } from 'react'
import type { Review, ReviewsResponse } from './types'

export const useReviews = () => {
    const [reviews, setReviews] = useState<Review[] | null>(null)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let cancelled = false
        fetch('/reviews.json', { cache: 'no-store' })
            .then(r => r.json())
            .then((data: ReviewsResponse) => {
                if (cancelled) return
                const safe = Array.isArray(data?.reviews) ? data.reviews : []
                setReviews(safe)
            })
            .catch(() => {
                if (cancelled) return
                setError('Не удалось загрузить отзывы')
                setReviews([])
            })
        return () => { cancelled = true }
    }, [])

    return { reviews, error }
}

