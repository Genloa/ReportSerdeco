import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import FormSigecom from "./FormSigecom";
import { sigecomSchema } from "../../../validations/sigecomSchema";

export default function ModalSigecom({ ref }) {
  const [selectedEstado, setSelectedEstado] = useState(null);
  const [selectedMunicipio, setSelectedMunicipio] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, dirtyFields },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      cedula: "",
      cuentaContrato: "",
      estadoCC: "",
      municipioCC: "",
      parroquiaCC: "",
    },
    resolver: zodResolver(sigecomSchema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:3001/api/getSigecom", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data), // aquí mandas todo el formulario
      });
      const result = await response.json();
      console.log("Respuesta del backend:", result);
    } catch (error) {
      console.error("Error enviando datos:", error);
    }
    reset();
    setSelectedEstado(null);
    setSelectedMunicipio(null);
    setValue("estadoCC", null);
    setValue("municipioCC", null);
    setValue("parroquiaCC", null);
  };

  return (
    <div
      className="modal fade"
      ref={ref}
      id="modalSigecom"
      tabIndex="-1"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      role="dialog"
      aria-labelledby="modalTitleId"
      aria-hidden="true"
    >
      <div
        className="modal-dialog modal-dialog-centered modal-xl "
        role="document"
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="modalTitleId">
              Reporte SIGECOM
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <form id="form-report-sigecom" onSubmit={handleSubmit(onSubmit)}>
              <FormSigecom
                register={register}
                control={control}
                setValue={setValue}
                dirtyFields={dirtyFields}
                errors={errors}
                selectedEstado={selectedEstado}
                setSelectedEstado={setSelectedEstado}
                selectedMunicipio={selectedMunicipio}
                setSelectedMunicipio={setSelectedMunicipio}
              />
            </form>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              form="form-report-sigecom"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
