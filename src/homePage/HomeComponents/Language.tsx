import { useEffect, useState } from "react";
import { axiosClient } from "../../axiosClient/axiosClient";
import HomePage from "./homePage";

interface ILanguage {
    id: number,
    title: string,
    native_title: string,
    short_code: string,
    is_rtl: boolean,
}

export default function Language () {
    const [language, setLanguage] = useState<ILanguage[]>([])

    async function getLanguage () {
        const response = await axiosClient.get('/languages')
       console.log("Languages:", response.data.data);
        setLanguage(response.data.data)
    }
    useEffect(() => {
    getLanguage();
}, []);
  return <>
  <select>
    {language.map((x) => (<option key={x.id} value={x.id}>{x.title}</option>))}
    
    </select>
  
  
  
  
  
  
  
  
  </>
}