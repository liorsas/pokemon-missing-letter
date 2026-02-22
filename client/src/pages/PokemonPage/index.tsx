import { useEffect, useState } from "react";
import { getRandomPokemonName } from "../../api/http";
import styles from "./styles.module.scss";

export default function PokemonPage() {
  const [counter, setCounter] = useState(0);
  const [pokemonName, setPokemonName] = useState("");
  const [userInput, setUserInput] = useState("");
  const [missingLetter, setMissingLetter] = useState("");
  const [nameWithmissingLetter, setNameWithmissingLetter] = useState("");

  useEffect(() => {
    const storedCounter = localStorage.getItem("userCounter");
    if (storedCounter) {
      setCounter(Number(storedCounter));
    }
  }, []);

  const handleClickChooseName = async () => {
    const res = await getRandomPokemonName();
    setPokemonName(res.name);
    setMissingLetter(res.missingLetter);
    setNameWithmissingLetter(res.nameWithmissingLetter ?? "");

    console.log(
      `The missing letter is ${res.missingLetter} and the full name is ${res.name}`
    );
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value);
  };

  const handleClickGuss = () => {
    if (userInput === missingLetter) {
      alert("Correct!");
      setCounter(counter + 1);
      localStorage.setItem("userCounter", String(counter + 1));
      setPokemonName("");
      setUserInput("");
      setNameWithmissingLetter("");
    }
  };

  const handleResetCounter = ()=>{
    setCounter(0);
    localStorage.setItem("userCounter", "0");
  }

  return (
    <div className={styles.pageContainer}>
      <div className={styles.gameContainer}>
        <div className={styles.header}>
          <h1>פוקימון ניחוש מילה </h1>
          <div className={styles.counter}>{ `מספר ניחושים מוצלחים ${counter}`}</div>
          <div className={styles.reset} onClick={ handleResetCounter}>איפוס</div>
        </div>


        <button className={styles.startButton} onClick={handleClickChooseName}>
          Start Game - choose name
        </button>

        {nameWithmissingLetter ? (
          <p className={styles.pokemonName}>{nameWithmissingLetter}</p>
        ) : (
          "בחר שם פוקימון"
        )}

        <input
          className={styles.inputCont}
          type="text"
          value={userInput}
          onChange={handleInputChange}
        />

        <button
          className={styles.startButton}
          onClick={ handleClickGuss}
        >
          {" "}
          נחש את האות{" "}
        </button>
      </div>
    </div>
  );
}
