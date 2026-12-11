import {
  useEffect,
  useState,
  useRef,
} from "react";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import {
  rachel_db,
} from "../firebase.js";


export default function useImagePopup() {

  const [
    showImagePopup,
    setShowImagePopup,
  ] = useState(false);

  const markedAsShown = useRef(false);

  const popupRef = doc(
    rachel_db,
    "appMeta",
    "easterEggs"
  );


  useEffect(() => {
    const checkPopup = async () => {
      try {
        const snapshot = await getDoc(popupRef);

        const data = snapshot.exists()
          ? snapshot.data()
          : {};

        if (!data.gift_card) {
          setShowImagePopup(true);
        }

      } catch (error) {
        console.error(
          "Could not check gift card:",
          error
        );
      }
    };

    checkPopup();

  }, []);


  const markImagePopupShown = async () => {
    if (markedAsShown.current) {
      return;
    }

    markedAsShown.current = true;

    try {
      await setDoc(
        popupRef,
        {
          gift_card: true,
          gift_card_shown_at: serverTimestamp(),
        },
        {
          merge: true,
        }
      );

    } catch (error) {
      markedAsShown.current = false;

      console.error(
        "Could not update gift card:",
        error
      );
    }
  };


  const closeImagePopup = () => {
    setShowImagePopup(false);
  };


  return {
    showImagePopup,
    closeImagePopup,
    markImagePopupShown,
  };
}