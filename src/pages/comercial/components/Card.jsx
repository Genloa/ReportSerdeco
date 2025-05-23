import {
  faPlugCircleCheck,
  faRightToBracket,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Modal } from "bootstrap/dist/js/bootstrap.bundle.min";
import PropTypes from "prop-types";

export default function Card({ modalS }) {
  const openModal = () => {
    if (modalS.current) {
      new Modal(modalS.current).show();
    }
  };

  return (
    <>
      <div className="card border-white text-center shadow p-3 mb-5 bg-body-tertiary rounded">
        <div className="card-body">
          <div className="text-center">
            <FontAwesomeIcon icon={faPlugCircleCheck} className="fs-1" />
          </div>
          <h5 className="card-title">SIGECOM</h5>

          <div className="btn-group btn-group-sm mt-2" role="group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={openModal}
            >
              <FontAwesomeIcon icon={faRightToBracket} className="fs-5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

Card.propTypes = {
  modalS: PropTypes.object.isRequired,
};
