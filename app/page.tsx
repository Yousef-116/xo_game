"use client";

import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get, update, onValue } from "firebase/database";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDQJQpmKp-Ffkz9To51pA9ZxD_7oC3zN38",
  authDomain: "xo-game-ae7b9.firebaseapp.com",
  projectId: "xo-game-ae7b9",
  storageBucket: "xo-game-ae7b9.appspot.com",
  messagingSenderId: "418879005181",
  appId: "1:418879005181:web:5893d95d07bc3b751bb994",
  measurementId: "G-8NX5EMW78T",
  databaseURL: "https://xo-game-ae7b9-default-rtdb.firebaseio.com",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export default function Login() {
  const [playerOne, setPlayerOne] = useState("");
  const [playerTwo, setPlayerTwo] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const createOrJoinRoom = async () => {
    if (!playerOne || !playerTwo) {
      alert("Please enter both player names.");
      return;
    }

    setLoading(true);

    const dbRef = ref(db, "rooms");
    const snapshot = await get(dbRef);
    let foundRoomKey: string | null = null;

    if (snapshot.exists()) {
      snapshot.forEach((childSnapshot) => {
        const room = childSnapshot.val();
        if (room.players.playerOne === playerTwo && !room.players.playerTwo) {
          foundRoomKey = childSnapshot.key;
          return true;
        }
      });
    }

    if (foundRoomKey) {
      const updates: Record<string, any> = {};
      updates[`rooms/${foundRoomKey}/players/playerTwo`] = playerOne;
      //updates[`rooms/${foundRoomKey}/Reset`] = 0;

      await update(ref(db), updates);
      waitForSecondPlayer(foundRoomKey);
    } else {
      const newRoomKey = `${playerOne}_${playerTwo}`;
      const newRoomRef = ref(db, `rooms/${newRoomKey}`);
      await set(newRoomRef, {
        players: {
          playerOne: playerOne,
          playerTwo: null,
        },
        board: Array<string>(9).fill(""),
        turn: playerOne,
        //status: "waiting", // Initial status
      });
      waitForSecondPlayer(newRoomKey);
    }
  };

  const waitForSecondPlayer = (roomId: string) => {
    const roomRef = ref(db, `rooms/${roomId}`);

    onValue(roomRef, (snapshot) => {
      const room = snapshot.val();
      if (room && room.players.playerTwo) {
        setLoading(false);
        router.push(`/game?roomId=${roomId}&playerOne=${playerOne}&playerTwo=${playerTwo}`);
      }
    });
  };

  function onScreen() {
    const names = `playerOne=${encodeURIComponent(playerOne)}&playerTwo=${encodeURIComponent(playerTwo)}`;
    router.push(`/offline?${names}`);
  }

  return (
    <main className="container home-screen">
      <section className="home-card">
        <div className="brand-mark" aria-hidden="true">XO</div>
        <p className="eyebrow">A little friendly rivalry</p>
        <h1 className="home-title">XO <span>ARENA</span></h1>
        <p className="home-copy">Quick to learn, hard to put down. Choose your players and make your move.</p>
        <aside className="entry-help">
          <strong>How to start</strong>
          <p>Enter both names above. Choose Play online for a remote match, or Play on same screen to use those names in a local match.</p>
        </aside>

        <form
          className="setup-form"
          onSubmit={(event) => {
            event.preventDefault();
            void createOrJoinRoom();
          }}
        >
          <label className="field-group">
            <span className="field-label">Player 1 name</span>
            <input
              className="field"
              type="text"
              placeholder="Type player 1 name"
              value={playerOne}
              onChange={(e) => setPlayerOne(e.target.value)}
              autoComplete="off"
              maxLength={24}
              required
            />
          </label>
          <label className="field-group">
            <span className="field-label">Player 2 name</span>
            <input
              className="field"
              type="text"
              placeholder="Type player 2 name"
              value={playerTwo}
              onChange={(e) => setPlayerTwo(e.target.value)}
              autoComplete="off"
              maxLength={24}
              required
            />
          </label>
          <div className="play-btns">
            <button className="online" type="submit" disabled={loading}>
              {loading ? "Waiting for a player..." : "Play online"}
            </button>
            <button className="onscreen" type="button" onClick={onScreen}>
              Play on same screen
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
