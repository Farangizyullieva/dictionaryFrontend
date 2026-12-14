import { useEffect, useState } from "react";
import { axiosClient } from "../axiosClient/axiosClient";
import { useParams } from "react-router";


interface IWord {
    id : number;
    dictionary_id : number;
    part_of_speech_id : number ; 
    value : string; 
    normalized_value : string;
}

interface IMeaning {
    id : number ; 
    word_id : number;
    short_value : string | null ;
    value: string;
    normalized_value: string;
    notes: string | null;
    cefr_level: string | null;
    position: number;

}

interface IPartOfSpeech {
    id: number;
    language_id: number;
    title: string;
}
interface IPronunciation {
    id: number;
    word_id: number;
    category_id: number;
    value: string;
    audio: string;
    category: {
        id: number;
        language_id: number;
        title: string;
        description: string | null;
        position: number;
    };
}
interface IExample {
    id: number;
    meaning_id: number;
    value: string;
    usage: string;
}

//  useEffect(() => {
//         async function getDictionary() {
//             const response = await axiosClient.get("/dictionaries");

//             console.log("Dictionaries:", response.data);
//             setDictionary(response.data);
//         } getDictionary();
//     }, []);

export default function Dictionary () {
     const { id } = useParams();
    const [words, setWords] = useState<IWord[]>([]);
    const [meaning, setMeaning] = useState<IMeaning[]>([])
    const [speech, setSpeech] = useState<IPartOfSpeech[]>([]);
    const [prounc, setPronounc] = useState<IPronunciation[]>([]);
    const [examples, setExamples] = useState<IExample[]>([]);
    useEffect(() => {
            async function getWords() {
                const response = await axiosClient.get("/words");
                console.log("Words:", response.data);
                setWords(response.data);
            } getWords();
        }, []);

    useEffect(() => {
            async function getMeaning() {
                const response = await axiosClient.get("/meanings");
                console.log("Meaning:", response.data);
                setMeaning(response.data);
            } getMeaning();
        }, []);

    useEffect(() => {
        async function getPartOfSpeech() {
            const response = await axiosClient.get("/parts-of-speech");

            console.log("PartOfSpeech:", response.data);
            setSpeech(response.data);
        } getPartOfSpeech();
    }, []);

    useEffect(() => {
        async function getPronounciation() {
         const response = await axiosClient.get("/pronunciations");

            console.log("Prounciations:", response.data);
            setPronounc(response.data);
        } getPronounciation();
    }, []);useEffect(() => {
    async function getExamples() {
        const response = await axiosClient.get("/examples");

        console.log("Examples:", response.data);
        setExamples(response.data);
    }

    getExamples();
}, []);



    const word = words.find((item) => item.id === Number(id));
    const meanings= meaning.filter((item) => item.word_id === Number(id))
    const wordSpeech = speech.find((item) => item.id === word?.part_of_speech_id);
    const wordLevel = meanings.find((item) => item.cefr_level !== null)?.cefr_level;
    const pronounc = prounc.filter((item) => item.word_id=== Number(id));
    const wordExamples = examples.filter((item) => meanings.some((meaning) => meaning.id === item.meaning_id)
);
    

    return <>

    <div className="w-full min-h-screen bg-[#F7F7FC] flex justify-center">
        <div className="w-[90%] flex flex-col items-top m-2">
            <div>
                <h1 className="text-4xl font-bold text-[#1A1F2C]">{word?.value} </h1>

            </div>
            <div className="flex items-center gap-3 mt-3 ">
           {pronounc.map((item) => (
        <div key={item.id} className="flex items-center gap-2">
            <span className="text-gray-500 font-medium">
                {item.category.title}
            </span>

            <p className="text-xl">{item.value}</p>

                       <img src="/Speaker.svg" alt="Listen" className="w-6 h-6 cursor-pointer" onClick={() => {
                        const audio = new Audio(item.audio);
                        audio.play();
                        }}/>
                        </div>
                ))}
               
            </div>
            <div className="mt-6"> {meanings.map((item) => (
                <div key={item.id} className="mb-6">
                    <h2 className="text-xl font-semibold">{item.value}</h2>
                    {wordExamples.filter((example) => example.meaning_id === item.id).map((example) => (
                    <div key={example.id} className="mt-3"><p>{example.value}</p>
                        <p className="text-gray-500">{example.usage}</p>
                    </div>))}
                    </div>
                ))}
                </div>
                
        </div>
    </div>
 
    
    
    
    
    
    
    
    
    
    
    
    
    
    </>



    


}
