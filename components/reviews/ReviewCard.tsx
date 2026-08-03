"use client";

import React from "react";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import Rating from "@mui/material/Rating";
import type { Review } from "./types";

const ReviewCard = ({ review }: { review: Review }) => (
    <Card
        variant="outlined"
        sx={{
            borderRadius: 2,
            height: "100%",
            width: "100%",
            maxWidth: "420px",
        }}
    >
        <CardContent>
            <Stack direction="row" spacing={2}  sx={{ alignItems:"center", mb:1 }}>
                {review.authorPhoto ? (
                    <Box
                        component="img"
                        src={review.authorPhoto}
                        alt={review.author}
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            objectFit: "cover",
                        }}
                    />
                ) : (
                    <Box
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            bgcolor: "grey.200",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 600,
                        }}
                    >
                        {review.author?.slice(0, 1) || "Я"}
                    </Box>
                )}
                <Box>
                    {review.authorUrl ? (
                        <a
                            href={review.authorUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: "none" }}
                        >
                            <Typography
                                variant="subtitle1"
                                sx={{ fontWeight:600, lineHeight:1.2 }}
                            >
                                {review.author || "Яндекс пользователь"}
                            </Typography>
                        </a>
                    ) : (
                        <Typography
                            variant="subtitle1"
                            sx={{ fontWeight:600, lineHeight:1.2 }}
                        >
                            {review.author || "Яндекс пользователь"}
                        </Typography>
                    )}
                    <Stack direction="row" spacing={1} sx={{ alignItems:"center" }}>
                        <Rating
                            size="small"
                            name="read-only"
                            value={Number(review.rating) || 0}
                            precision={0.5}
                            readOnly
                            sx={{
                                "& .MuiRating-icon": {
                                    color: "#ffcc00",
                                },
                            }}
                        />
                        <Typography variant="caption" color="text">
                            {review.date}
                        </Typography>
                    </Stack>
                </Box>
            </Stack>
            <Typography variant="body1"  sx={{ whiteSpace:"pre-wrap" }}>
                {review.text}
            </Typography>
            {review.ownerReply && (
                <Box
                    sx={{
                        bgcolor: "grey.50",
                        borderLeft: (theme) =>
                            `3px solid ${theme.palette.divider}`,
                        borderRadius: 1,
                        mt:1.5,
                        px:1.5,
                        py:1
                    }}
                >
                    <Typography variant="caption" color="text">
                        Ответ владельца
                    </Typography>
                    <Typography variant="body2">{review.ownerReply}</Typography>
                </Box>
            )}
        </CardContent>
    </Card>
);

export default ReviewCard;
