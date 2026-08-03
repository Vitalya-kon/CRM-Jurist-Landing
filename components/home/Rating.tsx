'use client'
import React from 'react'
import Title from '@/components/ui/TextMUI/Title'
import { Box, Container } from '@mui/material'
import ReviewsWidget from '@/components/reviews/ReviewsWidget'

const Ratings = () => {
    return (
        <section
            className='bg-white w-full'
            id='ratings'
        >
            <Container
                id='ratings_anchor'
                className='anchor'
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    justifyContent: 'center',
                    width: '100vw',
                    'xl': {
                        width: '100%'
                    },
                    py: 10,
                }}
            >
                
                <h2 className="text-3xl font-bold md:text-4xl text-center">Отзывы на Яндексе</h2>
                <Box className='w-full flex flex-col items-center'>
                    <Box data-aos='fade-up' className='w-full overflow-hidden relative'>
                        <ReviewsWidget />
                    </Box>
                </Box>
            </Container>
        </section>
    )
}

export default Ratings