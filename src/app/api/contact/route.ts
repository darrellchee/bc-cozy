import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
    try {
        const data = await req.json();

        // Basic server-side validation
        if (!data.name || !data.email || !data.phone) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const submission = {
            id: crypto.randomUUID(),
            timestamp: new Date().toISOString(),
            ...data
        };

        // Ensure the data directory exists
        const dataDir = path.join(process.cwd(), "data");
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }

        const filePath = path.join(dataDir, "submissions.json");

        // Read existing submissions or start fresh array
        let existingSubmissions = [];
        if (fs.existsSync(filePath)) {
            const fileContent = fs.readFileSync(filePath, "utf-8");
            if (fileContent) {
                try {
                    existingSubmissions = JSON.parse(fileContent);
                } catch (e) {
                    console.error("Error parsing existing submissions", e);
                }
            }
        }

        // Append new submission
        existingSubmissions.push(submission);

        // Write back to file
        fs.writeFileSync(filePath, JSON.stringify(existingSubmissions, null, 2));

        return NextResponse.json({ success: true, id: submission.id }, { status: 201 });

    } catch (error) {
        console.error("Form submission error:", error);
        return NextResponse.json(
            { error: "Failed to process form submission" },
            { status: 500 }
        );
    }
}
