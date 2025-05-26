import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import Select from "react-select";

function FormSigecom({ register, control, dirtyFields, setValue, errors }) {
  const [estados, setEstados] = useState([]);
  const [municipios, setMunicipios] = useState([]);
  const [parroquias, setParroquias] = useState([]);

  const fetchEstado = async () => {
    try {
      const response = await fetch("http://localhost:3001/api/estados");
      const fetchedEstados = await response.json();
      setEstados(fetchedEstados);
      console.log("Estados fetched:", fetchedEstados);
    } catch (error) {
      console.error("Error fetching entes:", error);
    }
  };

  useEffect(() => {
    fetchEstado();
  }, []);

  // Opciones para cada select
  const estadoOptions = estados.map((estado) => ({
    value: estado.id,
    label: estado.nombre,
  }));

  const municipioOptions = municipios.map((mun) => ({
    value: mun.id,
    label: mun.nombre,
  }));

  const parroquiaOptions = parroquias.map((parr) => ({
    value: parr.id,
    label: parr.nombre,
  }));
  const getInputClassName = (fieldName) => {
    if (!dirtyFields[fieldName]) {
      return "form-control";
    }
    return `form-control ${errors[fieldName] ? "is-invalid" : "is-valid"}`;
  };
  return (
    <div className="row g-3">
      <div className="col-6">
        <div className="form-floating">
          <input
            type="text"
            id="cedula"
            className={getInputClassName("cedula")}
            placeholder="cedula"
            aria-label="cedula"
            {...register("cedula")}
          />
          <label htmlFor="cedula">Cedula Usuario</label>
          {errors.cedula?.message && (
            <div className="invalid-feedback">{errors.cedula?.message}</div>
          )}
        </div>
      </div>
      <div className="col-6">
        <div className="form-floating">
          <input
            type="text"
            id="cuentaContrato"
            className={getInputClassName("cuentaContrato")}
            placeholder="cuentaContrato"
            aria-label="cuentaContrato"
            {...register("cuentaContrato")}
          />
          <label htmlFor="cuentaContrato">Cuenta Contrato</label>
          {errors.cuentaContrato?.message && (
            <div className="invalid-feedback">
              {errors.cuentaContrato?.message}
            </div>
          )}
        </div>
      </div>

      {/* Select Estado */}
      <div className="col-4">
        <Controller
          control={control}
          name="estadoId"
          render={({ field }) => (
            <div>
              <Select
                {...field}
                options={estadoOptions}
                placeholder="Seleccionar Estado"
                isClearable
                value={estadoOptions.find(
                  (option) => option.value === field.value
                )}
                onChange={(selectedOption) => {
                  field.onChange(selectedOption);
                  setValue(
                    "estadoId",
                    selectedOption ? selectedOption.value : null
                  );
                }}
              />
              {errors.estadoId && (
                <div className="invalid-feedback d-block">
                  {errors.estadoId.message}
                </div>
              )}
            </div>
          )}
        />
      </div>

      {/* Select Municipio */}
      <div className="col-4">
        <Controller
          control={control}
          name="municipioId"
          render={({ field }) => (
            <div>
              <Select
                {...field}
                options={municipioOptions}
                placeholder="Seleccionar Municipio"
                isClearable
                value={municipioOptions.find(
                  (option) => option.value === field.value
                )}
                onChange={(selectedOption) => {
                  field.onChange(selectedOption);
                  setValue(
                    "municipioId",
                    selectedOption ? selectedOption.value : null
                  );
                }}
              />
              {errors.municipioId && (
                <div className="invalid-feedback d-block">
                  {errors.municipioId.message}
                </div>
              )}
            </div>
          )}
        />
      </div>

      {/* Select Parroquia */}
      <div className="col-4">
        <Controller
          control={control}
          name="parroquiaId"
          render={({ field }) => (
            <div>
              <Select
                {...field}
                options={parroquiaOptions}
                placeholder="Seleccionar Parroquia"
                isClearable
                value={parroquiaOptions.find(
                  (option) => option.value === field.value
                )}
                onChange={(selectedOption) => {
                  field.onChange(selectedOption);
                  setValue(
                    "parroquiaId",
                    selectedOption ? selectedOption.value : null
                  );
                }}
              />
              {errors.parroquiaId && (
                <div className="invalid-feedback d-block">
                  {errors.parroquiaId.message}
                </div>
              )}
            </div>
          )}
        />
      </div>
    </div>
  );
}

FormSigecom.propTypes = {
  register: PropTypes.func,
  control: PropTypes.object,
  setValue: PropTypes.func,
  dirtyFields: PropTypes.object,
  errors: PropTypes.object,
};

export default FormSigecom;
