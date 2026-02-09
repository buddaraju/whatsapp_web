import React, { useEffect } from "react";
import PropTypes from "prop-types";

function ToastNotification({ message, type = "success", show, onClose, duration = 3000 }) {
  // Auto-hide the toast after `duration` milliseconds
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => onClose(), duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1055 }}>
      <div
        className={`toast align-items-center text-white bg-${
          type === "success" ? "success" : "danger"
        } border-0 show`}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div className="d-flex">
          <div className="toast-body">{message}</div>
          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            onClick={onClose}
          />
        </div>
      </div>
    </div>
  );
}

ToastNotification.propTypes = {
  message: PropTypes.string.isRequired,
  type: PropTypes.oneOf(["success", "danger"]),
  show: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  duration: PropTypes.number,
};

export default ToastNotification;
