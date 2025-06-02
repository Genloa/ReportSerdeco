import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { zodResolver } from "@hookform/resolvers/zod";
import { sigecomSchema } from "../../../validations/sigecomSchema";

function FormCatastro({ onSubmit, defaultValues, handleClose }) {
  const [operadoras, setOperadoras] = useState([]);
  const [municipios, setMunicipios] = useState([]);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, dirtyFields },
    reset,
  } = useForm({
    mode: "onChange",
    defaultValues,
    resolver: zodResolver(sigecomSchema),
  });

  useEffect(() => {
    reset(defaultValues);
    fetchEstado();
    fetchMunicipios();
  }, [defaultValues, reset]);

  const enpoint = "http://localhost:3001/api";

  const fetchEstado = async () => {
    try {
      const response = await fetch(`${enpoint}/Operadoras`);
      const fetchedOperadoras = await response.json();
      const uniqueOperadoras = [];
      const seen = new Set();
      fetchedOperadoras.forEach((operadora) => {
        if (!seen.has(operadora.estadoCC)) {
          seen.add(operadora.estadoCC);
          uniqueOperadoras.push(operadora);
        }
      });
      setOperadoras(uniqueOperadoras);
      console.log("Operadoras fetched:", uniqueOperadoras);
    } catch (error) {
      console.error("Error fetching Operadoras:", error);
    }
  };

  const fetchMunicipios = async () => {
    try {
      const response = await fetch(`${enpoint}/Operadoras`);
      const fetched = await response.json();
      setMunicipios(fetched);
    } catch (error) {
      console.error("Error fetching municipios:", error);
    }
  };

  const estadoOptions = operadoras.map((operadora) => ({
    value: operadora.estadoCC,
    label: operadora.estadoCC,
  }));

  const interlocutorOptions = operadoras.map((operadora) => ({
    value: operadora.interlocutor,
    label: operadora.interlocutor,
  }));

  const municipioOptions = municipios
    .filter(
      (mun) =>
        !control._formValues.estadoCC ||
        mun.estadoCC === control._formValues.estadoCC
    )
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

  const getInputClassName = (fieldName) => {
    if (!dirtyFields[fieldName]) {
      return "form-control";
    }
    return `form-control ${errors[fieldName] ? "is-invalid" : "is-valid"}`;
  };

  const onSubmitForm = (data) => {
    const { tipoCedula, documento, ...rest } = data;
    const dataConcatenada = {
      ...rest,
      documento: `${tipoCedula || ""}${documento || ""}`,
    };
    onSubmit(dataConcatenada, reset);
  };

  return (
    <form className="row g-3" onSubmit={handleSubmit(onSubmitForm)}>
      <div className="row g-3">
        <div className="col-6">
          <div className="input-group ">
            <select
              className={`form-select flex-grow-0 bg-light ${
                errors.tipocedula ? "is-invalid" : ""
              }`}
              style={{ width: "60px" }}
              aria-label="Tipo de documento"
              {...register("tipoCedula")}
            >
              <option value="V">V</option>
              <option value="E">E</option>
            </select>
            <input
              type="text"
              id="documento"
              className={getInputClassName("documento")}
              placeholder="documento"
              aria-label="documento"
              {...register("documento")}
            />
            <label htmlFor="documento"></label>
            {errors.documento?.message && (
              <div className="invalid-feedback">
                {errors.documento?.message}
              </div>
            )}
          </div>
        </div>
        <div className="col-6">
          <div className="form-floating">
            <input
              type="text"
              id="cuentasap"
              className={getInputClassName("cuentasap")}
              placeholder="cuentasap"
              aria-label="cuentasap"
              {...register("cuentasap")}
            />
            <label htmlFor="cuentasap">Cuenta Contrato</label>
            {errors.cuentasap?.message && (
              <div className="invalid-feedback">
                {errors.cuentasap?.message}
              </div>
            )}
          </div>
        </div>
        {/* Select Estado */}
        <div className="col-4">
          <Controller
            control={control}
            name="interlocutor"
            render={({ field }) => (
              <div>
                <Select
                  {...field}
                  options={estadoOptions}
                  placeholder="Seleccionar interlocutor"
                  isClearable
                  value={
                    interlocutorOptions.find(
                      (option) => option.value === field.value
                    ) || null
                  }
                  onChange={(selectedOption) => {
                    field.onChange(
                      selectedOption ? selectedOption.value : null
                    );
                    setValue("municipioCC", null);
                  }}
                />
                {errors.interlocutor && (
                  <div className="invalid-feedback d-block">
                    {errors.interlocutor.message}
                  </div>
                )}
              </div>
            )}
          />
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
                  value={
                    estadoOptions.find(
                      (option) => option.value === field.value
                    ) || null
                  }
                  onChange={(selectedOption) => {
                    field.onChange(
                      selectedOption ? selectedOption.value : null
                    );
                    setValue("municipioCC", null);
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
                  value={
                    municipioOptions.find(
                      (option) => option.value === field.value
                    ) || null
                  }
                  isDisabled={!control._formValues.estadoCC}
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
      </div>
      <div className="modal-footer">
        <button
          type="button"
          className="btn btn-secondary"
          data-bs-dismiss="modal"
          onClick={handleClose}
        >
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary">
          Generar
        </button>
      </div>
    </form>
  );
}

FormCatastro.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  defaultValues: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default FormCatastro;
