'use client'

import React, { useCallback, useRef } from 'react'
import { Box, IconButton } from '@mui/material'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'

const Carousel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const scrollerRef = useRef<HTMLDivElement | null>(null)

    const scrollToNeighbor = useCallback((direction: 'left' | 'right') => {
        const el = scrollerRef.current
        if (!el) return
        const slides = Array.from(el.children) as HTMLElement[]
        if (slides.length === 0) return

        // Выравниваем смещения относительно области скролла, учитывая padding контейнера
        const paddingLeft = parseFloat(getComputedStyle(el).paddingLeft || '0')
        const offsets = slides.map(slide => slide.offsetLeft - el.offsetLeft - paddingLeft)

        const current = el.scrollLeft
        const epsilon = 4

        const nextIdx = offsets.findIndex(off => off > current + epsilon)
        const currentIdx = nextIdx === -1 ? slides.length - 1 : Math.max(0, nextIdx - 1)
        const targetIdx = direction === 'right'
            ? Math.min(currentIdx + 1, slides.length - 1)
            : Math.max(currentIdx - 1, 0)

        slides[targetIdx]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
    }, [])

    return (
        <Box>
            <Box
                ref={scrollerRef}
                className='max-w-[860px]'
                sx={{
                    display: 'flex',
                    gap: 2,
                    overflowX: 'auto',
                    pb: 2,
                    px: 1,
                    scrollSnapType: 'x mandatory',
                    scrollBehavior: 'smooth',
                    'scrollSnapStop': 'always',
                    overscrollBehaviorX: 'contain',
                    '&::-webkit-scrollbar': { height: 8 },
                    '&::-webkit-scrollbar-thumb': { bgcolor: 'divider', borderRadius: 8 }
                }}
            >
                {children}
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1 }}>
                <IconButton aria-label='Prev' onClick={() => scrollToNeighbor('left')} size='small'>
                    <ArrowBackIosNewIcon fontSize='small' />
                </IconButton>
                <IconButton aria-label='Next' onClick={() => scrollToNeighbor('right')} size='small'>
                    <ArrowForwardIosIcon fontSize='small' />
                </IconButton>
            </Box>
        </Box>
    )
}

export default Carousel

