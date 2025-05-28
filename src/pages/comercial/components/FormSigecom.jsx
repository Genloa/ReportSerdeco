import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import Select from "react-select";

function FormSigecom({
  register,
  control,
  dirtyFields,
  setValue,
  errors,
  selectedEstado,
  setSelectedEstado,
  selectedMunicipio,
  setSelectedMunicipio,
}) {
  const [estados, setEstados] = useState([]);
  const [municipios, setMunicipios] = useState([]);
  const [parroquias, setParroquias] = useState([]);

  const fetchEstado = async () => {
    try {
      const response = await fetch("http://localhost:3001/api/estados");
      const fetchedEstados = await response.json();
      const uniqueEstados = [];
      const seen = new Set();
      fetchedEstados.forEach((estado) => {
        if (!seen.has(estado.estadoCC)) {
          seen.add(estado.estadoCC);
          uniqueEstados.push(estado);
        }
      });
      setEstados(uniqueEstados);
    } catch (error) {
      console.error("Error fetching estados:", error);
    }
  };

  const fetchMunicipios = async () => {
    try {
      const response = await fetch("http://localhost:3001/api/estados");
      const fetched = await response.json();
      // Guardar todos los municipios, no filtrados aún
      setMunicipios(fetched);
    } catch (error) {
      console.error("Error fetching municipios:", error);
    }
  };

  const fetchParroquias = async () => {
    try {
      const response = await fetch("http://localhost:3001/api/estados");
      const fetched = await response.json();
      setParroquias(fetched);
    } catch (error) {
      console.error("Error fetching parroquias:", error);
    }
  };

  useEffect(() => {
    fetchEstado();
    fetchMunicipios();
    fetchParroquias();
  }, []);

  // Opciones para cada select
  const estadoOptions = estados.map((estado) => ({
    value: estado.estadoCC,
    label: estado.estadoCC,
  }));

  // Filtrar municipios según el estado seleccionado
  const municipioOptions = municipios
    .filter((mun) => !selectedEstado || mun.estadoCC === selectedEstado)
    .reduce((acc, mun) => {
      if (!acc.some((item) => item.municipioCC === mun.municipioCC)) {
        acc.push(mun);
      }
      return acc;
    }, [])
    .map((mun) => ({
      value: mun.municipioCC,
      label: mun.municipioCC,
    }));

  // Filtrar parroquias según el municipio seleccionado
  const parroquiaOptions = parroquias
    .filter(
      (parr) => !selectedMunicipio || parr.municipioCC === selectedMunicipio
    )
    .reduce((acc, parr) => {
      if (!acc.some((item) => item.parroquiaCC === parr.parroquiaCC)) {
        acc.push(parr);
      }
      return acc;
    }, [])
    .map((parr) => ({
      value: parr.parroquiaCC,
      label: parr.parroquiaCC,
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
          name="estadoCC"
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
                  field.onChange(selectedOption ? selectedOption.value : null);
                  setSelectedEstado(
                    selectedOption ? selectedOption.value : null
                  );
                  setValue(
                    "estadoCC",
                    selectedOption ? selectedOption.value : null
                  );
                  setValue("municipioCC", null);
                  setSelectedMunicipio(null);
                  setValue("parroquiaCC", null);
                }}
              />
              {errors.estadoCC && (
                <div className="invalid-feedback d-block">
                  {errors.estadoCC.message}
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
          name="municipioCC"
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
                  field.onChange(selectedOption ? selectedOption.value : null);
                  setValue(
                    "municipioCC",
                    selectedOption ? selectedOption.value : null
                  );
                  setSelectedMunicipio(
                    selectedOption ? selectedOption.value : null
                  );
                  setValue("parroquiaCC", null);
                }}
                isDisabled={!selectedEstado}
              />
              {errors.municipioCC && (
                <div className="invalid-feedback d-block">
                  {errors.municipioCC.message}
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
          name="parroquiaCC"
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
                  field.onChange(selectedOption ? selectedOption.value : null);
                  setValue(
                    "parroquiaCC",
                    selectedOption ? selectedOption.value : null
                  );
                }}
                isDisabled={!selectedMunicipio}
              />
              {errors.parroquiaCC && (
                <div className="invalid-feedback d-block">
                  {errors.parroquiaCC.message}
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
  selectedEstado: PropTypes.string,
  setSelectedEstado: PropTypes.string,
  selectedMunicipio: PropTypes.string,
  setSelectedMunicipio: PropTypes.string,
};

export default FormSigecom;
