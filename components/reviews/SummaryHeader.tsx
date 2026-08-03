'use client'

import React from 'react'
import { Box, Button, Stack, Typography } from '@mui/material'
import { StarsRow } from './Stars'

export const SummaryHeader = ({ avg, count }: { avg: number, count: number }) => (
    <Stack
        direction='column'
        spacing={10}
        sx={{ alignItems : "center", justifyContent : 'space-between', mb:2 }}
        className='bg-[#fafafa] w-fit px-10 py-3 rounded-lg !mx-auto'
    >
        <Stack
            direction='column'
            sx={{ alignItems : "center"}}
        >
            <Typography 
                variant='h6' 
                sx={{ fontWeight : 600 }}>
                    {avg.toFixed(1)} из 5
            </Typography>
            <StarsRow value={avg} />
            <a
                href='https://yandex.ru/profile/111969547764'
                target='_blank'
                rel='nofollow noreferrer noopener'
                className='mt-4'
            >
                <Box component='img' alt='review_yandex_map' loading='lazy' src='https://res.smartwidgets.ru/res/review_yandex_map.svg' sx={{ height: 20 }} />
            </a>
            <Typography
                 
                 sx={{ fontSize: 12, mt: 1 }}
                 color='gray'>На основе {count} оценок</Typography>
        </Stack>
        <a
            href='https://yandex.ru/profile/111969547764?add-review=true'
            target='_blank'
            rel='nofollow noreferrer noopener'
            style={{ textDecoration: 'none' }}
        >
            <Button variant='contained' size='small'>Оставить отзыв</Button>
        </a>
    </Stack>
)

