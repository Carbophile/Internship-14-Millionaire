export const questionsData = [
  {
    question: "Što je React?",
    answers: ["Programski jezik", "JavaScript biblioteka", "Baza podataka", "Operacijski sustav"],
    correct: 1
  },
  {
    question: "Tko je razvio React?",
    answers: ["Google", "Microsoft", "Meta (Facebook)", "Amazon"],
    correct: 2
  },
  {
    question: "Koji se hook koristi za upravljanje stanjem u funkcijskoj komponenti?",
    answers: ["useEffect", "useContext", "useReducer", "useState"],
    correct: 3
  },
  {
    question: "Koji se hook koristi za nuspojave (side effects)?",
    answers: ["useState", "useEffect", "useMemo", "useRef"],
    correct: 1
  },
  {
    question: "Što označava kratica JSX?",
    answers: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Xerox"],
    correct: 0
  },
  {
    question: "Kako se prosljeđuju podaci iz roditeljske komponente u dijete?",
    answers: ["State", "Hooks", "Props", "Context"],
    correct: 2
  },
  {
    question: "Koji se alat najčešće koristi za kreiranje React projekta danas?",
    answers: ["Vite", "Create React App", "Webpack", "Gulp"],
    correct: 0
  },
  {
    question: "Što je Virtual DOM?",
    answers: ["Stvarni DOM u pregledniku", "Lagana kopija stvarnog DOM-a", "Baza podataka za React", "CSS framework"],
    correct: 1
  },
  {
    question: "Koji hook omogućuje pristup DOM elementu izravno?",
    answers: ["useRef", "useDOM", "useEffect", "useCallback"],
    correct: 0
  },
  {
    question: "Što radi 'key' prop u listama?",
    answers: ["Pomaže Reactu identificirati elemente koji su se promijenili", "Određuje boju elementa", "Služi kao CSS klasa", "Povećava brzinu učitavanja slike"],
    correct: 0
  },
  {
    question: "Koji hook služi za optimizaciju performansi memoizacijom funkcija?",
    answers: ["useMemo", "useCallback", "useSyncExternalStore", "useTransition"],
    correct: 1
  },
  {
    question: "U kojem se file-u obično nalazi root element u Vite projektu?",
    answers: ["index.html", "main.jsx", "App.jsx", "index.css"],
    correct: 0
  },
  {
    question: "Što je Fragment u Reactu?",
    answers: ["Dio CSS-a", "Komponenta koja omogućuje grupiranje elemenata bez dodavanja čvora u DOM", "Greška u kodu", "Vanjska knjižnica"],
    correct: 1
  },
  {
    question: "Kako se zove mehanizam za upravljanje globalnim stanjem ugrađen u React?",
    answers: ["Redux", "Zustand", "Context API", "MobX"],
    correct: 2
  },
  {
    question: "Koji hook koristimo za memoizaciju izračunate vrijednosti?",
    answers: ["useMemo", "useCallback", "useRef", "useId"],
    correct: 0
  },
  {
    question: "Što se događa kada se state komponente promijeni?",
    answers: ["Stranica se osvježi", "Komponenta se ponovno renderira", "Aplikacija se gasi", "Ništa"],
    correct: 1
  },
  {
    question: "Što je 'Strict Mode' u Reactu?",
    answers: ["Način rada za strogo pisanje CSS-a", "Alat za provjeru potencijalnih problema u aplikaciji", "Sigurnosni protokol", "Verzija Reacta za mobitele"],
    correct: 1
  },
  {
    question: "Koji je pravilan način za ažuriranje state-a koji ovisi o prethodnom stanju?",
    answers: ["setState(state + 1)", "setState(prev => prev + 1)", "state = state + 1", "forceUpdate()"],
    correct: 1
  },
  {
    question: "Može li se React koristiti za mobilne aplikacije?",
    answers: ["Ne", "Da, putem React Native-a", "Samo za Android", "Samo za iOS"],
    correct: 1
  },
  {
    question: "Što je 'Lifting State Up'?",
    answers: ["Prebacivanje state-a u bazu", "Pomicanje state-a u najbližeg zajedničkog pretka", "Brisanje state-a", "Korištenje CSS-a za pozicioniranje"],
    correct: 1
  }
];
