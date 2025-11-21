import Swal from 'sweetalert2';
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

// 공통 dialog 설정
export const Dialog = {
    alert: (options, callback) => {
        options.confirmButtonText = "확인";

        MySwal.fire(options).then(() => {
            if (typeof callback === 'function') {
                callback();
            }
        });
    },

    confirm: (options, callback) => {
        options.showCancelButton = true;
        options.confirmButtonText = "확인";
        options.cancelButtonText = "취소";

        MySwal.fire(options).then((flag) => {
            if (flag.isConfirmed) {
                if (typeof callback === 'function') {
                    callback();
                }
            }
        });
    },
};