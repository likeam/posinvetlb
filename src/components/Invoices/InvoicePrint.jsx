// src/components/Invoices/InvoicePrint.jsx
import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { formatCurrency, formatDateTime } from "../../utils/formatters";
import { Printer, X, Download } from "lucide-react";

const InvoicePrint = ({ invoice, type, onClose }) => {
  const printRef = useRef();

  const isSale = type === "sale";
  const title = isSale
    ? "سیل بل / Sale Bill"
    : "پرچیز انوائس / Purchase Invoice";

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
        .no-print {
          display: none;
        }
      }
    `,
  });

  const handleDownload = () => {
    // Create a blob and download as PDF (simple text version)
    const content = printRef.current.innerHTML;
    const blob = new Blob([content], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${type}_${invoice.invoiceNo}.html`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center no-print">
          <h2 className="text-xl font-bold font-urdu">{title}</h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2 hover:bg-blue-600"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-green-500 text-white rounded-lg flex items-center gap-2 hover:bg-green-600"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-700 border rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div ref={printRef} className="p-8 print-area">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-urdu mb-2">گروسری اسٹور</h1>
            <p className="text-gray-600">
              Grocery Store - Your Trusted Grocery Partner
            </p>
            <p className="text-gray-600">123 Main Street, Gulberg, Lahore</p>
            <p className="text-gray-600">
              Phone: +92 300 1234567 | Email: info@grocerystore.com
            </p>
            <p className="text-gray-600">NTN: 1234567-8 | GST: 12-3456789</p>
            <div className="border-t-2 border-gray-300 my-4"></div>
            <h2 className="text-2xl font-bold font-urdu">
              {isSale ? "سیل انوائس" : "پرچیز انوائس"}
            </h2>
            <p className="text-gray-500 mt-1">
              Sale Invoice / Purchase Invoice
            </p>
          </div>

          {/* Invoice Details */}
          <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm text-gray-600 mb-1">
                انوائس نمبر / Invoice No:
              </p>
              <p className="font-bold text-lg">{invoice.invoiceNo}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">تاریخ / Date:</p>
              <p className="font-bold text-lg">
                {formatDateTime(invoice.date)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">
                {isSale ? "کلائنٹ / Client:" : "سپلائر / Supplier:"}
              </p>
              <p className="font-semibold font-urdu">
                {isSale
                  ? invoice.clientId
                    ? `Client #${invoice.clientId}`
                    : "Walk-in Customer / واک ان کسٹمر"
                  : invoice.supplierId
                    ? `Supplier #${invoice.supplierId}`
                    : "Unknown Supplier"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">
                ادائیگی کا طریقہ / Payment Method:
              </p>
              <p className="font-semibold capitalize">
                {invoice.paymentMethod || "Cash"}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <table className="w-full mb-6 border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="text-left py-3 px-2 font-bold">#</th>
                <th className="text-left py-3 px-2 font-bold font-urdu">
                  پروڈکٹ / Product
                </th>
                <th className="text-center py-3 px-2 font-bold">مقدار / Qty</th>
                <th className="text-right py-3 px-2 font-bold">قیمت / Price</th>
                <th className="text-right py-3 px-2 font-bold">کل / Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="py-3 px-2">{index + 1}</td>
                  <td className="py-3 px-2 font-urdu">{item.name}</td>
                  <td className="text-center py-3 px-2">{item.quantity}</td>
                  <td className="text-right py-3 px-2">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="text-right py-3 px-2 font-semibold">
                    {formatCurrency(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-300">
                <td
                  colSpan="4"
                  className="text-right py-3 px-2 font-bold text-lg"
                >
                  سب ٹوٹل / Subtotal:
                </td>
                <td className="text-right py-3 px-2 font-bold text-lg">
                  {formatCurrency(invoice.subtotal)}
                </td>
              </tr>
              {invoice.discount > 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="text-right py-2 px-2 text-green-600"
                  >
                    ڈسکاؤنٹ / Discount:
                  </td>
                  <td className="text-right py-2 px-2 text-green-600">
                    -{formatCurrency(invoice.discount)}
                  </td>
                </tr>
              )}
              <tr className="bg-gray-50">
                <td
                  colSpan="4"
                  className="text-right py-3 px-2 font-bold text-xl"
                >
                  ٹوٹل / Total:
                </td>
                <td className="text-right py-3 px-2 font-bold text-xl text-green-600">
                  {formatCurrency(invoice.total)}
                </td>
              </tr>
              <tr>
                <td colSpan="4" className="text-right py-2 px-2">
                  ادا شدہ / Paid:
                </td>
                <td className="text-right py-2 px-2">
                  {formatCurrency(invoice.paid || 0)}
                </td>
              </tr>
              <tr>
                <td colSpan="4" className="text-right py-2 px-2 font-semibold">
                  باقی / Balance:
                </td>
                <td
                  className={`text-right py-2 px-2 font-semibold ${(invoice.balance || 0) > 0 ? "text-red-600" : "text-green-600"}`}
                >
                  {formatCurrency(Math.abs(invoice.balance || 0))}
                  {(invoice.balance || 0) > 0
                    ? " (Due)"
                    : (invoice.balance || 0) < 0
                      ? " (Change)"
                      : ""}
                </td>
              </tr>
            </tfoot>
          </table>

          {/* Amount in Words */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">
              رقم الفاظ میں / Amount in Words:
            </p>
            <p className="font-urdu font-semibold">
              {numberToWords(invoice.total)} Rupees Only
            </p>
          </div>

          {/* Terms and Conditions */}
          <div className="mb-6">
            <h3 className="font-bold mb-2">
              شرائط و ضوابط / Terms & Conditions:
            </h3>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>
                پیداوار واپس نہیں کی جا سکتی / Goods once sold cannot be
                returned
              </li>
              <li>براہ کرم رسید محفوظ رکھیں / Please keep the receipt safe</li>
              <li>
                ادائیگی 15 دنوں میں مکمل کی جائے / Payment to be made within 15
                days
              </li>
            </ul>
          </div>

          {/* Footer */}
          <div className="border-t-2 border-gray-300 pt-6 mt-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-gray-600">
                  کسٹمر دستخط / Customer Signature
                </p>
                <div className="border-b border-gray-400 mt-2 mb-1"></div>
              </div>
              <div>
                <p className="text-sm text-gray-600">اسٹور مہر / Store Stamp</p>
                <div className="border-b border-gray-400 mt-2 mb-1"></div>
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  مجاز دستخط / Authorized Signatory
                </p>
                <div className="border-b border-gray-400 mt-2 mb-1"></div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-lg font-bold font-urdu">
              شکریہ! دوبارہ تشریف لائیں
            </p>
            <p className="text-gray-600">
              Thank you for shopping with us! We appreciate your business.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              ** This is a computer generated invoice, no signature required **
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function to convert numbers to words (English and Urdu)
const numberToWords = (num) => {
  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
  ];
  const tens = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];
  const teens = [
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];

  const convertLessThanThousand = (n) => {
    if (n === 0) return "";
    if (n < 10) return ones[n];
    if (n < 20) return teens[n - 10];
    if (n < 100)
      return (
        tens[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + ones[n % 10] : "")
      );
    return (
      ones[Math.floor(n / 100)] +
      " Hundred" +
      (n % 100 !== 0 ? " " + convertLessThanThousand(n % 100) : "")
    );
  };

  const convertToWords = (n) => {
    if (n === 0) return "Zero";
    let result = "";
    if (n >= 10000000) {
      result += convertLessThanThousand(Math.floor(n / 10000000)) + " Crore ";
      n %= 10000000;
    }
    if (n >= 100000) {
      result += convertLessThanThousand(Math.floor(n / 100000)) + " Lakh ";
      n %= 100000;
    }
    if (n >= 1000) {
      result += convertLessThanThousand(Math.floor(n / 1000)) + " Thousand ";
      n %= 1000;
    }
    if (n > 0) {
      result += convertLessThanThousand(n);
    }
    return result.trim();
  };

  const rupees = Math.floor(num);
  const paisa = Math.round((num - rupees) * 100);

  let result = convertToWords(rupees) + " Rupees";
  if (paisa > 0) {
    result += " and " + convertToWords(paisa) + " Paisa";
  }

  return result;
};

export default InvoicePrint;
