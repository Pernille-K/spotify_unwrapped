"use server";

import { Client } from "@upstash/qstash"

const qstashClient = new Client({
    token: process.env.QSTASH_TOKEN!,
})

export async function startSpotifySyncJob() {
    try {
        const response = await qstashClient.publishJSON({
        url: `${process.env.NEXT_PUBLIC_API_URL}/api/tracks/update`,
        body: {
            source: "manual-button",
        },
    });
    return response.messageId;
    } catch (error) {
        console.error("Failed to queue Qstash job:", error);
        return null;
    }
 }
    