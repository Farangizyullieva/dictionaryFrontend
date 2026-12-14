
import { useEffect, useState } from "react";
import { axiosClient } from "./axiosClient/axiosClient";

export interface IWord {
  id: number;
  value: string;
  normalized_value: string;
  dictionary: {
    id: number;
    title: string;
  };
  part_of_speech: {
    id: number;
    title: string;
    short_title: string;
  };
}

export default function Home() {
  const [words, setWords] = useState<IWord[]>([]);

  async function getAllWords() {
    const response = await axiosClient.get<IWord[]>("/words");
    setWords(response.data);
  }

  useEffect(() => {
    getAllWords();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-6">
        Welcome to Vocab!
      </h1>

      <div className="grid grid-cols-3 gap-5">
        {words.map((word) => (
          <div key={word.id} className="border rounded-xl p-5 bg-white">
            <h2 className="text-xl font-semibold">{word.value}</h2>
            <p>{word.part_of_speech.title}</p>
            <p>{word.dictionary.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
