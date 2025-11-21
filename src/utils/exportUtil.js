import { defaultNodes, defaultMarks } from "prosemirror-docx";
import { globalStylesString } from "@assets/styles/GlobalStyles"
import * as docx from "docx";

const today = new Date();
const formattedDate = today.toLocaleDateString('ko-KR'); // 한국 형식으로 날짜 포맷팅

const customMarks = {
    ...defaultMarks,
    strike: (state, node, mark) => ({ strike: true }),
    textStyle: (state, node, mark) => {
        let colorValue =
            mark.attrs.style?.match(/color:\s*([^;]+);?/i)?.[1]?.trim() ||
            mark.attrs.color;
        const options = {};
        if (colorValue) {
            if (colorValue.startsWith("rgb")) {
                colorValue = rgbToHex(colorValue);
            }
            options.color = colorValue;
        }
        return options;
    },
    highlight: (state, node, mark) => {
        let bgValue = mark.attrs.color || "";
        if (!bgValue && mark.attrs.style) {
            const bgMatch = mark.attrs.style.match(/background-color:\s*([^;]+);?/i);
            if (bgMatch) {
                bgValue = bgMatch[1].trim();
            }
        }
        const options = {};
        if (bgValue) {
            if (bgValue.startsWith("rgb")) {
                bgValue = rgbToHex(bgValue);
            }
            if (bgValue.startsWith("#")) {
                bgValue = bgValue.slice(1);
            }
            // 대문자로 변환
            bgValue = bgValue.toUpperCase();
            options.shading = {
                fill: bgValue,
            };
        }
        return options;
    },
};


const nodeSerializer = {
    ...defaultNodes,
    hardBreak: (state, node, parent, index) => {
        state.closeBlock(node);
    },
    heading: (state, node, parent, index) => {
        // heading 노드에도 textAlign 속성이 있다면 적용
        const alignment = node.attrs.textAlign || "left";
        state.addParagraphOptions({ alignment });
        state.renderInline(node);
        const headingLevel = [
            
            docx.HeadingLevel.HEADING_1,
            docx.HeadingLevel.HEADING_2,
            docx.HeadingLevel.HEADING_3,
        ][node.attrs.level - 1];
        state.closeBlock(node, { heading: headingLevel });
    },
    paragraph: (state, node, parent, index) => {
        // Tiptap의 TextAlign 확장에서 생성된 attrs.textAlign (없으면 left)
        const alignment = node.attrs.textAlign || "left";
        state.addParagraphOptions({ alignment });
        // 기본적으로 inline 콘텐츠를 렌더링합니다.
        state.renderInline(node);
        state.closeBlock(node);
    },
    image: (state, node, parent, index) => {
        const src = node.attrs.src;
        if (src) {
            state.image(src, 40, "center");
        }
        state.closeBlock(node);
    },
    imageResize: (state, node, parent, index) => {
        // imageResize 노드도 image 노드와 동일하게 처리
        const src = node.attrs.src;
        if (src) {
            state.image(src, 40, "center");
        }
        state.closeBlock(node);
    },
    orderedList: (state, node, parent, index) => {
        state.renderList(node, "numbered");
    },
    bulletList: (state, node, parent, index) => {
        state.renderList(node, "bullets");
    },
    listItem: (state, node, parent, index) => {
        state.renderListItem(node);
    },
    horizontalRule: (state, node, parent, index) => {
        state.closeBlock(node, { thematicBreak: true });
        state.closeBlock(node);
    },
    codeBlock(state, node) {
        // TODO: something for code
        state.renderContent(node);
        state.closeBlock(node);
    },
    table: (state, node, parent, index) => {
        state.table(node, {
            getCellOptions: (cellNode) => {
                const options = {};

                // 수직 정렬
                if (cellNode.attrs.verticalAlign) {
                    switch (cellNode.attrs.verticalAlign.toLowerCase()) {
                        case "middle":
                            options.verticalAlign = docx.VerticalAlign.CENTER;
                            break;
                        case "top":
                            options.verticalAlign = docx.VerticalAlign.TOP;
                            break;
                        case "bottom":
                            options.verticalAlign = docx.VerticalAlign.BOTTOM;
                            break;
                    }
                }

                // 텍스트 정렬
                if (cellNode.attrs.textAlign) {
                    // Note: Paragraph alignment should be set on individual paragraphs
                    // inside cells, but we can set a default here
                    options.alignment = cellNode.attrs.textAlign;
                }

                // 열 너비
                if (cellNode.attrs.colwidth && Array.isArray(cellNode.attrs.colwidth) && cellNode.attrs.colwidth.length > 0) {
                    // Convert from pixels to docx width units (twips)
                    // 1 twip = 1/20th of a point, 1 point = 1/72 inch
                    // Approximate conversion: multiply pixel by 15
                    const twips = Math.round(cellNode.attrs.colwidth[0] * 15);
                    options.width = { size: twips, type: docx.WidthType.DXA };
                }

                // 폰트 굵기
                if (cellNode.attrs.fontWeight && cellNode.attrs.fontWeight.toLowerCase() === "bold") {
                    options.bold = true;
                }

                // 배경색
                if (cellNode.attrs.backgroundColor) {
                    let bgColor = cellNode.attrs.backgroundColor;
                    if (bgColor.startsWith("rgb")) {
                        bgColor = rgbToHex(bgColor);
                    }
                    if (bgColor.startsWith("#")) {
                        bgColor = bgColor.slice(1).toUpperCase();
                    }
                    options.shading = { fill: bgColor };
                }

                return options;
            },
            getRowOptions: (rowNode) => {
                // Add any row-specific options here
                const options = {};

                // If you have header rows, you can set them here
                if (rowNode.attrs.isHeader) {
                    options.tableHeader = true;
                }

                // Row height can be set if available in attributes
                if (rowNode.attrs.rowHeight) {
                    options.height = { value: rowNode.attrs.rowHeight, rule: docx.HeightRule.EXACT };
                }

                return options;
            },
            getTableOptions: () => {
                // Global table options
                return {
                    // Set table width to 100% of page width
                    width: { size: 100, type: docx.WidthType.PERCENTAGE },
                    // Optional: set table borders
                    borders: {
                        top: { style: docx.BorderStyle.SINGLE, size: 3, color: "#ffffff" },
                        bottom: { style: docx.BorderStyle.SINGLE, size: 1, color: "#000000" },
                        left: { style: docx.BorderStyle.SINGLE, size: 1, color: "#000000" },
                        right: { style: docx.BorderStyle.SINGLE, size: 1, color: "#000000" },
                        insideHorizontal: { style: docx.BorderStyle.SINGLE, size: 3, color: "#666666" },
                        insideVertical: { style: docx.BorderStyle.SINGLE, size: 1, color: "#000000" },
                    }
                };
            }
        });
    },
    tableWrapper: (state, node, parent, index) => {
        // tableWrapper 자체를 건너뛰고, 내부의 table 노드를 그대로 렌더링합니다.
        state.renderContent(node);
    },
};

/** Word 다운로드 */
export const exportToWord = async (editorDoc) => {
    let processedHtml = processHTML(editorDoc);
    const globalStyles = getGlobalStyles();

    const styledHtml = `<html><head><meta charset="UTF-8"><style>${globalStyles}</style></head><body>${processedHtml}</body></html>`;

    const blob = new Blob([styledHtml], { type: "application/msword" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `연구노트_${formattedDate}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

const processHTML = (editorDoc) => {
    let html = editorDoc.getHTML();
    html = html.replace(/<mark(.*?)>(.*?)<\/mark>/g, `<span$1">$2</span>`);
    html = html.replace(/<img([^>]*)\sstyle=["'][^"']*\bwidth\s*:\s*(\d+)(?:px|%)?;?\s*(?:height\s*:\s*(\d+)(?:px|%)?;?)?[^"']*["']([^>]*)>/gi,
        `<img$1 width="$2" height="$3"$4>`);
    return html;
};

const getGlobalStyles = () => {
    return `${globalStylesString}`;
};

const rgbToHex = (rgb) => {
    const result = rgb.match(/\d+/g);
    if (!result) return rgb;
    return (
        "#" +
        result
            .map((x) => {
                const hex = parseInt(x).toString(16);
                return hex.length === 1 ? "0" + hex : hex;
            })
            .join("")
    );
};

async function prefetchHttpsImages(editorDoc) {
    // 에디터 문서를 순회하며 이미지 노드를 수집
    const imageNodes = []; // 예: { node, pos } 형태로 수집
    editorDoc.descendants((node, pos) => {
        if (node.type.name === 'imageResize' && node.attrs.src.startsWith('http')) {
            imageNodes.push({ node, pos });
        }
    });

    const proxyUrl = 'https://cors-anywhere.herokuapp.com/';

    // 각 https 이미지에 대해 fetch하여 data URL로 변환
    await Promise.all(
        imageNodes.map(async ({ node, pos }) => {
            const response = await fetch(proxyUrl + node.attrs.src);
            if (!response.ok) {
                throw new Error("Failed to fetch image from URL");
            }
            const blob = await response.blob();
            const dataUrl = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
            // 여기서 editorDoc을 직접 수정할 수 있다면 해당 노드의 src를 dataUrl로 변경
            // 만약 불가능하다면, serialize 전에 새 문서를 구성하는 방법을 고려해야 합니다.
            node.attrs.src = dataUrl;
        })
    );
}