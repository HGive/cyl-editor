import api from "./api";

export const commonApiLogin = async (url, requestBody = {}, config = {}) => {
    const _url = `${import.meta.env.VITE_CORE_URL}${url}`
    try {
        const response = await api.post(_url, requestBody, config);
        return response;
    } catch (error) {
        console.error(`api login 요청 ${_url} 실패 : `, error);
    }
}

export const commonApiGET = async (url, params) => {
    const _url = `${import.meta.env.VITE_CORE_URL}${url}`
    try {
        const response = await api.get(_url, { params: params });
        return response.data;
    } catch (error) {
        console.error(`api get 요청 ${_url} 실패 : `, error);
    }
}

export const commonApiPOST = async (url, requestBody = {}, config = {}) => {
    const _url = `${import.meta.env.VITE_CORE_URL}${url}`
    try {
        const response = await api.post(_url, requestBody, config);
        return response;
    } catch (error) {
        console.error(`api post 요청 ${_url} 실패 : `, error);
    }
}

export const commonApiGETPdfUrl = async (url) => {
    const _url = `${import.meta.env.VITE_CORE_URL}${url}`;
    try {
        const response = await api.get(_url, { responseType: "blob" });
        const blob = new Blob([response.data], { type: "application/pdf" });
        const pdfUrl = URL.createObjectURL(blob);
        return pdfUrl;
    } catch (error) {
        console.error(`api get 요청 ${_url} 실패 :`, error);

        // Blob 형식 에러 메시지 추출
        if (
            error.response &&
            error.response.data instanceof Blob &&
            error.response.data.type === "application/json"
        ) {
            try {
                const text = await error.response.data.text();
                const json = JSON.parse(text);
            } catch (parseError) {
                console.error("오류 응답을 처리할 수 없습니다.");
            }
        }

        console.error("서버와 통신 중 오류가 발생했습니다.");
    }
}

export const commonApiGETFileDownload = async (url) => {
    const _url = `${import.meta.env.VITE_CORE_URL}${url}`;
    try {
        const response = await api.get(_url, { responseType: "blob" });

        // 파일 이름 추출 (백엔드에서 헤더 설정한 경우)
        const contentDisposition = response.headers['content-disposition'];
        const contentType = response.headers['content-type'];
        let downloadFileName = '';
        if (contentDisposition) {
            const match = contentDisposition.match(/filename="?([^"]+)"?/);
            if (match?.[1]) {
                downloadFileName = decodeURIComponent(match[1]);
            }
        }

        // 브라우저 다운로드 처리
        const url = window.URL.createObjectURL(new Blob([response.data], { type: response.headers['content-type'] }));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', downloadFileName);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error(`api get 요청 ${_url} 실패 :`, error);

        // Blob 형식 에러 메시지 추출
        if (
            error.response &&
            error.response.data instanceof Blob &&
            error.response.data.type === "application/json"
        ) {
            try {
                const text = await error.response.data.text();
                const json = JSON.parse(text);
            } catch (parseError) {
                console.error("오류 응답을 처리할 수 없습니다.");
            }
        }

        console.error("서버와 통신 중 오류가 발생했습니다.");
    }
}

// ai 전용 api
export const aiPostAPI = async (url, requestBody = {}, config = {}) => {
    const _url = `${import.meta.env.VITE_AI_URL}${url}`
    const response = await api.post(_url, requestBody, config);
    return response.data;

}

export const aiPutAPI = async (url, requestBody) => {
    const _url = `${import.meta.env.VITE_AI_URL}${url}`;
    const response = await api.put(_url, requestBody);
    return response.data;

};

export const aiGetAPI = async (url) => {
    const _url = `${import.meta.env.VITE_AI_URL}${url}`
    const response = await api.get(_url);
    return response.data;

}

export const aiDeleteAPI = async (url) => {
    const _url = `${import.meta.env.VITE_AI_URL}${url}`;
    const response = await api.delete(_url);
    return response.data;

};