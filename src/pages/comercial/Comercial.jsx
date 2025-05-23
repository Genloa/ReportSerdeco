import { useRef } from "react";
import Dash from "../../components/layouts/Dash";
import Card from "./components/Card";
import ModalSigecom from "./components/ModalSigecom";

export default function Comercial() {
  const modalSigecomRef = useRef(null);

  return (
    <Dash>
      <ModalSigecom ref={modalSigecomRef} />
      <div className="d-flex justify-content-between align-items-center">
        <h5 className="card-title fs-3">Comercial</h5>
      </div>

      <div className="container">
        <div className="form-floating mb-3 mt-3">
          <input
            type="search"
            className="form-control"
            placeholder="Buscar"
            aria-label="Buscar"
          />
          <label htmlFor="floatingInput">Buscar Reporte</label>
        </div>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <Card modalS={modalSigecomRef} />
        </div>
      </div>
    </Dash>
  );
}
