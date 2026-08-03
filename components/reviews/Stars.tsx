"use client";

import React from "react";
import { Box, Stack } from "@mui/material";

const Star = ({ filled }: { filled: number }) => {
    const fillPercent = Math.max(0, Math.min(100, filled));
    return (
        <Box sx={{ position: "relative", width: 28, height: 28 }}>
            <Box
                component="svg"
                sx={{ position: "absolute", inset: 0, color: "divider" }}
                viewBox="0 0 24 24"
            >
                <path
                    fill="currentColor"
                    d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z"
                />
            </Box>
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    width: `${fillPercent}%`,
                    overflow: "hidden",
                }}
            >
                <Box
                    component="svg"
                    sx={{ position: "absolute", inset: 0, color: "#ffcc00" }}
                    viewBox="0 0 24 24"
                >
                    <path
                        fill="currentColor"
                        d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z"
                    />
                </Box>
            </Box>
        </Box>
    );
};

export const StarsRow = ({ value }: { value: number }) => (
    <Stack direction="row" spacing={0.5} 
        sx={{ alignItems : "center" }}>
        {[1, 2, 3, 4, 5].map((i) => {
            const filled = Math.max(0, Math.min(1, value - (i - 1))) * 100;
            return <Star key={i} filled={filled} />;
        })}
    </Stack>
);
