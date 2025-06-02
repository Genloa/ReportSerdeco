import { useState } from "react";
import FormCatastro from "./FormCatastro";

export default function ModalCatastro({ show, handleClose, handleShowToast }) {
  const [selectedReporte, setSelectedConsulta] = useState("");
  const handleReporteChange = (event) => {
    setSelectedConsulta(event.target.value);
  };
  return (
    <>
      <div
        className={`modal fade ${show ? "show d-block" : "d-none"}`}
        id="modalCatastro"
        tabIndex="-1"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        role="dialog"
        aria-labelledby="modalTitleId"
        aria-hidden={!show ? "true" : "false"} // <-- Cambia aquí
      >
        <div
          className="modal-dialog modal-dialog-centered modal-xl "
          role="document"
        >
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="modalTitleId">
                Reportes Catastro
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={handleClose}
              ></button>
            </div>
            <div className="modal-body">
              <div className="col form-floating mb-3 mt-3">
                <select
                  className="form-control"
                  id="floatingConsultaType"
                  aria-label="Seleccione Reporte"
                  value={selectedReporte}
                  onChange={handleReporteChange}
                >
                  <option value="">Seleccione</option>
                  <option value="especifica">Catastro Especifica</option>
                  <option value="resumen_cenae">Resumen por CNEA</option>
                  <option value="resumen_publicos">Resumen Publicos</option>
                  <option value="resumen_privados">Resumen Privados</option>
                </select>
                <label className="z-0" htmlFor="floatingConsultaType">
                  Reportes
                </label>
              </div>

              {selectedReporte === "especifica" && (
                <FormCatastro></FormCatastro>
              )}
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop fade show"></div>}
    </>
  );
}
