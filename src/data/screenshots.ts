import type { ImageMetadata } from "astro";
import sample1 from "../assets/screenshots/sample-1.svg";
import sample2 from "../assets/screenshots/sample-2.svg";
import sample3 from "../assets/screenshots/sample-3.svg";
import sample4 from "../assets/screenshots/sample-4.svg";
import sample5 from "../assets/screenshots/sample-5.svg";

export type Screenshot = {
    image: ImageMetadata;
    alt: string;
};

export const screenshots: Screenshot[] = [
    { image: sample1, alt: "대화 화면 예시" },
    { image: sample2, alt: "페르소나 화면 예시" },
    { image: sample3, alt: "설정 화면 예시" },
    { image: sample4, alt: "대화 화면 예시" },
    { image: sample5, alt: "페르소나 화면 예시" },
];
