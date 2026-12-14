

interface IYourDictionaries{
  title: string;
  sourceLanguage: string;
  targetLanguage: string;
  wordCount: number;
}



export default function YourDictionaries({
  title,
  sourceLanguage,
  targetLanguage,
  wordCount,
}: IYourDictionaries) {
  return (
    <div>
      <h2>{title}</h2>

      <p>
        {sourceLanguage} = {targetLanguage}
      </p>

      <p>{wordCount} words · Active</p>
    </div>
  );
}