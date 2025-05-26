import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import FormSigecom from "./FormSigecom";
import { sigecomSchema } from "../../../validations/sigecomSchema";

export default function ModalSigecom({ ref }) {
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
      tipoCedula: "V",
      cedula: "",
      cuentaContrato: "",
      Estado: "",
      municipio: "",
      parroquia: "",
    },
    resolver: zodResolver(sigecomSchema),
  });

  const onSubmit = async (data) => {
    console.log("Form data submitted:", data);
    reset();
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
              form="form-create-paciente"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
