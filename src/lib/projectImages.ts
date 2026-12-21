import type { ImageMetadata } from "astro";

export type ProjectImage = {
    image: ImageMetadata;
    order: number;
};

const IMAGE_PATH_PATTERN = /\/projects\/([^/]+)\/([^/]+)\.[^.]+$/;

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
    "../assets/projects/*/*.{png,jpg,jpeg,webp,avif,svg,PNG,JPG,JPEG}",
    { eager: true },
);

export function getProjectImages(project: string): ProjectImage[] {
    const images: ProjectImage[] = [];
    for (const [path, module] of Object.entries(imageModules)) {
        const [, folder, name] = path.match(IMAGE_PATH_PATTERN) ?? [];
        if (folder !== project) {
            continue;
        }
        if (!/^[1-9]\d*$/.test(name)) {
            throw new Error(`이미지 이름은 1, 2, 3처럼 숫자여야 합니다: projects/${folder}/${name}`);
        }
        const order = Number(name);
        if (images.some((image) => image.order === order)) {
            throw new Error(`이미지 번호가 겹칩니다: projects/${folder}/${name}`);
        }
        images.push({ image: module.default, order });
    }
    return images.sort((left, right) => left.order - right.order);
}
