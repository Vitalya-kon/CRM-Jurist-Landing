"use client";

import React, { useMemo } from "react";
import { Box, Card, CardContent, Stack } from "@mui/material";
// import type { Review } from './types'
import { useReviews } from "./useReviews";
import ReviewCard from "./ReviewCard";
import { SummaryHeader } from "./SummaryHeader";
import Carousel from "./Carousel";
// import { AutoUpdateReviews } from './AutoUpdateReviews'

const ReviewsWidget = () => {
    const { reviews, error } = useReviews();

    // Функция для парсинга русской даты формата "DD месяца"
    const parseRussianDate = (dateStr: string): Date => {
        const monthNames: { [key: string]: number } = {
            января: 0,
            февраля: 1,
            марта: 2,
            апреля: 3,
            мая: 4,
            июня: 5,
            июля: 6,
            августа: 7,
            сентября: 8,
            октября: 9,
            ноября: 10,
            декабря: 11,
        };

        const parts = dateStr.trim().split(" ");
        if (parts.length < 2) return new Date(0); // Неверный формат

        const day = parseInt(parts[0], 10);
        const monthName = parts[1].toLowerCase();
        const month = monthNames[monthName] ?? 0;

        // Определяем год
        let year;
        if (parts.length === 3) {
            // Если год указан (формат "DD месяца YYYY")
            year = parseInt(parts[2], 10);
        } else {
            // Если год не указан
            const currentYear = new Date().getFullYear();
            const currentMonth = new Date().getMonth(); // Текущий месяц (0-11)

            // Создаем дату с текущим годом
            // const dateWithCurrentYear = new Date(currentYear, month, day);

            // Если такая дата в текущем году еще не наступила (например, сейчас март, а дата - декабрь),
            // значит, эта дата относится к прошлому году.
            // ИЛИ если дата в этом году уже прошла, но мы хотим показывать её как прошлогоднюю для сортировки.
            // Простое правило: если месяц даты > текущего месяца, то берем прошлый год.
            // Или если месяц совпадает, но день больше текущего, то тоже прошлый год.
            if (
                month > currentMonth ||
                (month === currentMonth && day > new Date().getDate())
            ) {
                year = currentYear - 1;
            } else {
                year = currentYear;
            }
        }

        // Создаем объект Date в UTC, чтобы избежать проблем с часовыми поясами при сравнении
        return new Date(Date.UTC(year, month, day));
    };

    // Сортированные отзывы от новых к старым
    const sortedReviews = useMemo(() => {
        if (!reviews || reviews.length === 0) return [];
        return [...reviews].sort((a, b) => {
            const dateA = parseRussianDate(a.date);
            const dateB = parseRussianDate(b.date);
            return dateB.getTime() - dateA.getTime(); // От новых к старым
        });
    }, [reviews]);

    const summary = useMemo(() => {
        if (!reviews || reviews.length === 0) return { avg: 0, count: 0 };
        const valid = reviews.filter(
            (r) => typeof r.rating === "number" && !Number.isNaN(r.rating),
        );
        const avg = valid.length
            ? valid.reduce((a, b) => a + (b.rating || 0), 0) / valid.length
            : 0;
        return { avg: Math.round(avg * 10) / 10, count: reviews.length };
    }, [reviews]);

    return (
        <Box className="w-full" sx={{ maxWidth: 1200, mx: "auto" }}>
            {/* <AutoUpdateReviews /> */}
            <Stack
                direction={{ xs: "column", lg: "row" }}
                spacing={2}
                sx={{ alignItems: { xs: 'stretch', lg: 'flex-start' } }}
            >
                <SummaryHeader avg={summary.avg} count={summary.count} />
                <Box sx={{ flex: 1 }}>
                    {!reviews && !error && (
                        <Stack spacing={2}>
                            {Array.from({ length: 3 }).map((_, i) => (
                                <Card
                                    key={i}
                                    variant="outlined"
                                    sx={{ borderRadius: 2 }}
                                >
                                    <CardContent>
                                        <Stack
                                            direction="row"
                                            spacing={2}
                                            sx={{ alignItems: "center", mb: 1 }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: "50%",
                                                    bgcolor: "grey.200",
                                                }}
                                            />
                                            <Box sx={{ flex: 1 }}>
                                                <Box
                                                    sx={{
                                                        width: 160,
                                                        height: 16,
                                                        bgcolor: "grey.200",
                                                        borderRadius: 1,
                                                        mb: 0.5,
                                                    }}
                                                />
                                                <Box
                                                    sx={{
                                                        width: 120,
                                                        height: 14,
                                                        bgcolor: "grey.100",
                                                        borderRadius: 1,
                                                    }}
                                                />
                                            </Box>
                                        </Stack>
                                        <Box
                                            sx={{
                                                width: "100%",
                                                height: 48,
                                                bgcolor: "grey.50",
                                                borderRadius: 1,
                                            }}
                                        />
                                    </CardContent>
                                </Card>
                            ))}
                        </Stack>
                    )}

                    {reviews && (
                        <Carousel>
                            {sortedReviews.slice(0, 20).map((r) => (
                                <Box
                                    key={r.id}
                                    sx={{
                                        scrollSnapAlign: "start",
                                        scrollSnapStop: "always",
                                        flex: {
                                            xs: "0 0 86%",
                                            sm: "0 0 360px",
                                            md: "0 0 420px",
                                            lg: "0 0 420px",
                                        },
                                        maxWidth: {
                                            xs: "86%",
                                            sm: "360px",
                                            md: "420px",
                                            lg: "420px",
                                        },
                                    }}
                                >
                                    <ReviewCard review={r} />
                                </Box>
                            ))}
                        </Carousel>
                    )}
                </Box>
            </Stack>
        </Box>
    );
};

export default ReviewsWidget;
