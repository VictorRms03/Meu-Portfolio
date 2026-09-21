import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} - ${siteConfig.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    padding: "80px",
                    background:
                        "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)",
                    color: "#ffffff",
                    fontFamily: "sans-serif",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        fontSize: "28px",
                        color: "#a78bfa",
                        marginBottom: "24px",
                    }}
                >
                    <div
                        style={{
                            width: "12px",
                            height: "12px",
                            borderRadius: "50%",
                            background: "#a78bfa",
                        }}
                    />
                    Olá, eu sou
                </div>
                <div
                    style={{
                        fontSize: "96px",
                        fontWeight: 800,
                        lineHeight: 1.05,
                        letterSpacing: "-2px",
                    }}
                >
                    {siteConfig.name}
                </div>
                <div
                    style={{
                        fontSize: "48px",
                        fontWeight: 400,
                        marginTop: "16px",
                        color: "#d4d4d8",
                    }}
                >
                    {siteConfig.jobTitle}
                </div>
                <div
                    style={{
                        display: "flex",
                        marginTop: "64px",
                        fontSize: "28px",
                        color: "#a78bfa",
                    }}
                >
                    {siteConfig.url.replace("https://", "")}
                </div>
            </div>
        ),
        { ...size }
    );
}
