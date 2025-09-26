import { useEffect, useState } from "react";
import Dash from "../../components/layouts/Dash";
import Card from "../../components/Card";
import { Toast } from "bootstrap/dist/js/bootstrap.bundle.min";
import * as XLSX from "xlsx";

export default function ExportLaGuaira() {
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [cargando, setCargando] = useState(false);

  const handleShowToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const toastEl = document.getElementById("liveToastSIGECOM");
      if (toastEl) {
        const toast = new Toast(toastEl);
        toast.show();
        const timeout = setTimeout(() => {
          setShowToast(false);
        }, 3000);
        return () => clearTimeout(timeout);
      }
    }
  }, [showToast]);

  const exportarExcel = async () => {
    setCargando(true);
    try {
      const res = await fetch(
        `/corpoelec/CorpoelecRest/rest/OficinaService/DeudasPorEstado/LaGuaira`
      );

      const contentType = res.headers.get("content-type");

      if (!res.ok) {
        const texto = await res.text();
        console.error("Error del servidor:", texto);
        handleShowToast("❌ Error del servidor al consultar deudas.");
        setCargando(false);
        return;
      }

      if (!contentType || !contentType.includes("application/json")) {
        const texto = await res.text();
        console.error("Respuesta inesperada:", texto);
        handleShowToast("❌ El servidor no devolvió datos válidos.");
        setCargando(false);
        return;
      }

      const cuentas = await res.json();

      if (!Array.isArray(cuentas) || cuentas.length === 0) {
        handleShowToast("⚠️ No se encontraron cuentas con deuda.");
        setCargando(false);
        return;
      }

      const hoja = cuentas.map((cuenta) => ({
        "Cuenta Contrato": `${cuenta.cuentaContrato}.${cuenta.digitoVerificador}`,
        "Nombre Usuario": cuenta.nombreUsuario || "No disponible",
        Dirección: cuenta.direccion || "No disponible",
        "Deuda Energía": Number(cuenta.deudaEnergiaTotal || 0),
        "Deuda Aseo": Number(cuenta.deudaAseoTotal || 0),
        "Deuda Relleno": Number(cuenta.deudaRellenoTotal || 0),
        "Total Deuda":
          Number(cuenta.deudaEnergiaTotal || 0) +
          Number(cuenta.deudaAseoTotal || 0) +
          Number(cuenta.deudaRellenoTotal || 0),
      }));

      const libro = XLSX.utils.book_new();
      const hojaExcel = XLSX.utils.json_to_sheet(hoja);
      XLSX.utils.book_append_sheet(libro, hojaExcel, "Deudas La Guaira");

      const fecha = new Date().toISOString().slice(0, 10);
      XLSX.writeFile(libro, `Deudas_LaGuaira_${fecha}.xlsx`);

      handleShowToast("✅ Archivo Excel generado con éxito.");
    } catch (err) {
      console.error("Error exportando deudas:", err);
      handleShowToast("❌ No se pudo generar el archivo.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <Dash>
      <div className="container py-4">
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <div className="col">
            <Card
              modalS={exportarExcel}
              reporte={
                cargando ? "Generando Excel..." : "Exportar Deudas La Guaira"
              }
            />
          </div>
        </div>
      </div>

      <div className="toast-container position-fixed bottom-0 end-0 p-3">
        <div
          id="liveToastSIGECOM"
          className="toast"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="toast-header">
            <strong className="me-auto">Notificación</strong>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="toast"
              aria-label="Close"
            ></button>
          </div>
          <div className="toast-body">{toastMessage}</div>
        </div>
      </div>
    </Dash>
  );
}
