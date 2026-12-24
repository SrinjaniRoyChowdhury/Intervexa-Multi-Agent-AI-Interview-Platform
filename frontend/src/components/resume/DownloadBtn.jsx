import { FiDownload } from "react-icons/fi";
import { useReactToPrint } from "react-to-print";
import { deductCoins } from "../../apis/user.api.js";

function DownloadBtn({ docRef, setUser }) {
  const handlePdf = useReactToPrint({
    contentRef: docRef,
    documentTitle: "IntervexaPDF",
  });

  const handleDownload = async () => {
    try {
      const coinResponse = await deductCoins({
        coins: 10,
        action: "download-pdf",
      });
      handlePdf()
      setUser((prev) => ({
        ...prev,
        interviewCoin: coinResponse?.interviewCoin,
      }));
      handlePdf()
    } catch (error) {
      if(error.response?.status === 403) {
        return alert("Not enough Interview Coins.");
      }

      alert(
        error.response?.data?.message || 
        "Something went wrong."
      );
    }
  };
  return (
    <button
      onClick={handleDownload}
      className="flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-xs text-white"
    >
      <FiDownload />
      Download PDF
    </button>
  );
}

export default DownloadBtn;