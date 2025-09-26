import React, { useState } from "react";
import * as XLSX from "xlsx";

export default function ExportarDeudasLaGuaira({ handleShowToast }) {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const exportarExcel = async () => {
    setError("");
    setCargando(true);

    try {
      const res = await fetch(
        `/corpoelec/CorpoelecRest/rest/OficinaService/DeudasPorEstado/LaGuaira`
      );
      const cuentas = await res.json();

      if (!Array.isArray(cuentas) || cuentas.length === 0) {
        setError("⚠️ No se encontraron cuentas con deuda en La Guaira.");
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

      XLSX.writeFile(
        libro,
        `Deudas_LaGuaira_${new Date().toISOString().slice(0, 10)}.xlsx`
      );

      handleShowToast("Archivo Excel generado con éxito.");
    } catch (err) {
      console.error("Error exportando deudas:", err);
      setError("❌ No se pudo obtener la información.");
      handleShowToast("Error al generar Excel.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="container my-4">
      <h4 className="mb-3">
        <strong>Exportar Cuentas con Deuda - Estado La Guaira</strong>
      </h4>
      <button
        className="btn btn-success"
        onClick={exportarExcel}
        disabled={cargando}
      >
        {cargando ? "Generando Excel..." : "Exportar a Excel"}
      </button>
      {error && <p className="text-danger mt-3">{error}</p>}
    </div>
  );
}
