import axios from "axios";
import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import Loading from "./Loading";
import { FiCopy, FiCheck } from "react-icons/fi";

const App = () => {
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [question, setQuestion] = useState("");
  const [data, setData] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingStatus(true);

    try {
      const res = await axios.post("https://mychatbot-gemtalkai-1.onrender.com/ask", { question });

      const finalRes = res.data;
      const output =
        finalRes?._finalDat ??
        finalRes?.finalData ??
        finalRes?.data ??
        finalRes?.answer ??
        finalRes?.message ??
        JSON.stringify(finalRes);

      setData(output);
    } catch (error) {
      console.error(error);
      setData("Error fetching response. Check console for details.");
    } finally {
      setLoadingStatus(false);
    }
  };

  const handleCopy = () => {
    if (!data) return;
    navigator.clipboard.writeText(data);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      <h1 className="text-center mt-10 mb-8 font-extrabold text-4xl tracking-wide text-gray-900">
        GemTalk AI
      </h1>

      <div className="max-w-[1100px] mx-auto grid lg:grid-cols-2 grid-cols-1 gap-7 px-5 pb-14">

        {/* Left Box */}
        <form
          onSubmit={handleSubmit}
          className="shadow-xl border border-gray-200 rounded-2xl p-6 
          bg-white/70 backdrop-blur-md transition-all duration-300 
          hover:shadow-2xl hover:-translate-y-1"
        >
          <h2 className="text-lg font-semibold mb-4 text-gray-800 tracking-wide">
            Prompt Input
          </h2>

          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full p-4 h-[180px] border border-gray-300 rounded-xl 
            focus:border-black/70 focus:ring-2 focus:ring-gray-300 
            outline-none transition bg-white"
            placeholder="Type your question here..."
          ></textarea>

          <button
            type="submit"
            className="bg-gradient-to-r from-black to-gray-700 hover:from-gray-900 hover:to-black 
            text-white w-full py-3 mt-5 rounded-xl font-semibold text-lg shadow-md 
            transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
          >
            Generate Response
          </button>
        </form>

        {/* Right Box */}
        <div
          className="shadow-xl border border-gray-200 rounded-2xl p-6 
          bg-white/70 backdrop-blur-md transition-all duration-300 
          hover:shadow-2xl hover:-translate-y-1 relative"
        >
          <h2 className="text-lg font-semibold mb-4 text-gray-800 tracking-wide">
            AI Response
          </h2>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="absolute top-6 right-6 bg-gray-200 hover:bg-gray-300 
            p-2 rounded-lg transition shadow-sm active:scale-90"
            title="Copy output"
          >
            {copied ? (
              <FiCheck className="text-green-600 text-xl" />
            ) : (
              <FiCopy className="text-gray-700 text-xl" />
            )}
          </button>

          <div className="h-[350px] border border-gray-300 rounded-xl p-4 
          text-left overflow-y-auto bg-gray-50 text-gray-800 leading-relaxed">
            {loadingStatus ? <Loading /> : <ReactMarkdown>{data}</ReactMarkdown>}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;