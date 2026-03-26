// src/components/Invoices/SaleBill.jsx
import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { formatCurrency, formatDateTime } from "../../utils/formatters";
import { Printer, X } from "lucide-react";

const SaleBill = ({ sale, onClose }) => {
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    pageStyle: `
      @page {
        size: A4;
        margin: 0;
      }
      @media print {
        body {
          margin: 0;
          padding: 20px;
        }
      }
    `,
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold font-urdu">سیل بل</h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="p-2 text-blue-600 hover:text-blue-800"
            >
              <Printer className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div ref={printRef} className="p-6 print-area">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold font-urdu">گروسری اسٹور</h1>
            <p className="text-sm text-gray-600">123 Main Street, City</p>
            <p className="text-sm text-gray-600">Phone: +92 300 1234567</p>
            <p className="text-sm text-gray-600">
              Email: info@grocerystore.com
            </p>
            <div className="border-t my-4"></div>
            <h2 className="text-xl font-bold">سیل انوائس</h2>
          </div>

          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <span className="font-semibold">انوائس نمبر:</span>
              <span>{sale.invoiceNo}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">تاریخ:</span>
              <span>{formatDateTime(sale.date)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">کلائنٹ:</span>
              <span className="font-urdu">
                {sale.clientId
                  ? `Client #${sale.clientId}`
                  : "Walk-in Customer"}
              </span>
            </div>
          </div>

          <table className="w-full mb-4 border-collapse">
            <thead>
              <tr className="border-b-2">
                <th className="text-left py-2">پروڈکٹ</th>
                <th className="text-center py-2">مقدار</th>
                <th className="text-right py-2">قیمت</th>
                <th className="text-right py-2">کل</th>
              </tr>
            </thead>
            <tbody>
              {sale.items.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="py-2 font-urdu">{item.name}</td>
                  <td className="text-center py-2">{item.quantity}</td>
                  <td className="text-right py-2">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="text-right py-2">
                    {formatCurrency(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2">
                <td colSpan="3" className="text-right py-2 font-semibold">
                  سب ٹوٹل:
                </td>
                <td className="text-right py-2">
                  {formatCurrency(sale.subtotal)}
                </td>
              </tr>
              {sale.discount > 0 && (
                <tr>
                  <td colSpan="3" className="text-right py-2 text-green-600">
                    ڈسکاؤنٹ:
                  </td>
                  <td className="text-right py-2 text-green-600">
                    -{formatCurrency(sale.discount)}
                  </td>
                </tr>
              )}
              <tr className="border-t-2">
                <td colSpan="3" className="text-right py-2 font-bold text-lg">
                  ٹوٹل:
                </td>
                <td className="text-right py-2 font-bold text-lg">
                  {formatCurrency(sale.total)}
                </td>
              </tr>
              <tr>
                <td colSpan="3" className="text-right py-2">
                  ادا شدہ:
                </td>
                <td className="text-right py-2">{formatCurrency(sale.paid)}</td>
              </tr>
              <tr>
                <td colSpan="3" className="text-right py-2 font-semibold">
                  باقی:
                </td>
                <td
                  className={`text-right py-2 font-semibold ${sale.balance > 0 ? "text-red-600" : "text-green-600"}`}
                >
                  {formatCurrency(Math.abs(sale.balance))}{" "}
                  {sale.balance > 0 ? "(Due)" : "(Change)"}
                </td>
              </tr>
            </tfoot>
          </table>

          <div className="text-center mt-6 pt-4 border-t">
            <p className="text-sm text-gray-600">شکریہ! دوبارہ تشریف لائیں</p>
            <p className="text-sm text-gray-600">
              Thank you for shopping with us!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SaleBill;
