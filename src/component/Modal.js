import ReactDOM from "react-dom";

const Modal = ({ isOpen, onClose, header, body, footer, option }) => {
    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <div className="ai-modal">
            <div className={`modal fade modal-box ${option && option.size === 'large' ? 'modal-box-large' : ''}`}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        {/* Header */}
                        <div className="modal-header">
                            {header}
                        </div>

                        {/* Body */}
                        <div className="modal-body">
                            {body}
                        </div>

                        {/* Footer */}
                        <div className="modal-footer">
                            {footer}
                        </div>

                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default Modal;