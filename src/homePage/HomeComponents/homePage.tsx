import { useEffect, useState } from "react";
import Language from "./Language";
import { axiosClient } from "../../axiosClient/axiosClient";
import { useNavigate } from "react-router";

interface IWord {
    id: number;
    dictionary_id: number;
    part_of_speech_id: number;
    value: string;
    normalized_value: string;

}
interface IMeaning {
    id: number;
    word_id: number;
    value: string;
    cefr_level: string | null;
}

interface IPartofSpeech {
    id: number,
    language_id: number,
    title: string
}
const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

export default function HomePage() {
    const [search, setSearch] = useState('')
    const [words, setWords] = useState<IWord[]>([]);
    const [dictionary, setDictionary] = useState([])
    const [meaning, setMeaning] = useState<IMeaning[]>([])
    const [speech, setSpeech] = useState<IPartofSpeech[]>([])
    const navigate = useNavigate();

    useEffect(() => {
        async function getWords() {
            const response = await axiosClient.get("/words");
            console.log("Words:", response.data);
            setWords(response.data);
        } getWords();
    }, []);
    useEffect(() => {
        async function getDictionary() {
            const response = await axiosClient.get("/dictionaries");

            console.log("Dictionaries:", response.data);
            setDictionary(response.data);
        } getDictionary();
    }, []);

    const filteredWords = words.filter((word) =>
        word.value.toLowerCase().includes(search.toLowerCase())
    );
    useEffect(() => {
        async function getMeanings() {
            const response = await axiosClient.get("/meanings");
            console.log("Meanings:", response.data);
            setMeaning(response.data);
        }
        getMeanings();
    }, []);

    useEffect(() => {
        async function getPartOfSpeech() {
            const response = await axiosClient.get("/parts-of-speech");

            console.log("PartOfSpeech:", response.data);
            setSpeech(response.data);
        } getPartOfSpeech();
    }, []);



    return (
        <>
            <div className="w-full flex justify-center items-center bg-[#F7FAF9]">
                <div className="w-[90%] h-100 bg-[#ECEEFE] rounded-xl border border-[#1F272A]">
                    <div className="flex flex-col mt-8 ml-8">
                        <h1 className="text-[#1A1F2C] font-bold text-3xl">
                            Words have meaning Discover Yours
                        </h1>

                        <p className="text-[#5E677A] font-regular text-[16px]">
                            Explore definitions, translations and connections between words
                        </p>

                        <div className="w-180 h-18 rounded-lg bg-[#F7F9FA] border border-[#E1E5EF] m-6">
                            <div className="flex items-center gap-10 p-3">
                                <div className="flex flex-col gap-2">
                                    <label>Source Language</label>
                                    <Language />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label>Target Language</label>
                                    <Language />
                                </div>
                            </div>

                            <div className="flex items-center w-107.5 h-14 rounded-lg bg-white border border-[#E1E5EF] px-4">
                                <input
                                    className="w-full outline-none bg-transparent"
                                    type="text"
                                    placeholder="Search a word..."
                                    value={search}
                                    onChange={(x) => setSearch(x.target.value)}
                                />

                                <button className="w-[86px] h-[44.44px] bg-[#5045e9] hover:bg-[#4035d5] text-white rounded-lg transition m-1">
                                    Search
                                </button>
                            </div>

                            {search && filteredWords.map((word) => {
                                const wordMeaning = meaning.find(
                                    (item) => item.word_id === word.id && item.cefr_level !== null
                                );
                                const wordSpeech = speech.find(
                                    (item) => item.id === word.part_of_speech_id
                                );


                                return (
                                    <div
                                        key={word.id}
                                        onClick={() => navigate(`/dictionary/${word.id}`)}
                                        className="flex items-center justify-between bg-white border-b border-[#E1E5EF] p-5 cursor-pointer hover:bg-[#F7F9FC]"
                                    >
                                        <h1 className="text-xl font-semibold ">
                                            {word.value}
                                        </h1>
                                        <p>
                                            {wordMeaning?.value}
                                        </p>

                                        <p className="flex flex-row justify-center items-center  px-3 py-2 whitespace-nowrap shrink-0 w-fit min-w-max  text-[#4F41E6] bg-[#ECEEFE] rounded-[11px]">
                                            {wordSpeech?.title}
                                        </p>




                                        <div className="flex flex-row justify-center items-center  px-3 py-2 whitespace-nowrap shrink-0 w-fit min-w-max  text-[#4F41E6] bg-[#ECEEFE] rounded-[11px]  ">

                                            <p className="whitespace-nowrap">

                                                {wordMeaning?.cefr_level?.toUpperCase() || "Level yo'q"}


                                            </p>
                                        </div>





                                        <p className="text-2xl text-gray-400">›</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );


}
