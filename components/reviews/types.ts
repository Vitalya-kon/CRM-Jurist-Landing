export type Review = {
    id: string
    author: string
    rating: number
    date: string
    text: string
    authorUrl?: string
    authorPhoto?: string
    photos?: string[]
    ownerReply?: string
}

export type ReviewsResponse = {
    updatedAt?: string
    reviews: Review[]
}

