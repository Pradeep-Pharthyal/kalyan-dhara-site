"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Copy } from "lucide-react";
import { generateUpiQr } from "@/app/utils/generateUpiQr";
import Modal from "../common/model";
import { qrData } from "@/app/constants/bankDetails";

type Props = {
  open: boolean;
  onClose: () => void;
  amount?: number;
};

export default function GpayQrModal({ open, onClose, amount }: Props) {
  const [qr, setQr] = useState<string>("");

  useEffect(() => {
    if (!open) return;

    const upiUrl = `upi://pay?pa=${qrData?.UPI_ID}&pn=${encodeURIComponent(
      qrData?.HOLDER_NAME
    )}&am=${amount || ""}&cu=INR`;

    generateUpiQr(upiUrl).then(setQr);
  }, [open, amount]);

  const copyUpi = async () => {
    await navigator.clipboard.writeText(qrData?.UPI_ID);
    alert("UPI ID copied");
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="w-full max-w-sm mx-auto bg-white rounded-xl px-6 py-5 text-center space-y-4">
        {/* 👤 Profile + Name */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-14 h-14 rounded-full bg-[#3eb249] text-white flex items-center justify-center text-xl font-bold">
            {qrData?.HOLDER_NAME.charAt(0)}
          </div>
          <h3 className="text-lg font-semibold">{qrData?.HOLDER_NAME}</h3>
          <p className="text-sm text-gray-500">Scan to pay</p>
        </div>

        {/* 📷 QR */}
        {qr && (
          <div className="flex justify-center">
            <Image
              src={qr}
              alt="UPI QR"
              width={300}
              height={220}
              className="rounded-lg border"
            />
          </div>
        )}

        {/* 🟢 UPI Support */}
        <p className="text-sm text-gray-500">Pay with any UPI app</p>

        {/* 🏦 Bank Info */}
        <div className="text-sm text-gray-700 font-medium">{qrData?.BANK_NAME}</div>

        {/* 🔗 UPI ID + Copy */}
        <div className="flex items-center justify-center gap-2 bg-gray-100 rounded-lg px-3 py-2 text-sm">
          <span>{qrData?.UPI_ID}</span>
          <button onClick={copyUpi}>
            <Copy size={16} />
          </button>
        </div>

        {/* 📱 App Icons (Optional but GPay-like) */}
        <div className="flex justify-center gap-3 pt-2 opacity-80">
          <Image src="/upi/gpay.svg" alt="GPay" width={28} height={28} />
          <Image src="/upi/phonepay.svg" alt="PhonePe" width={28} height={28} />
          <Image src="/upi/paytm.svg" alt="Paytm" width={28} height={28} />
        </div>
      </div>
    </Modal>
  );
}
