import { useState } from "react";

const faqs = [
  { id: 1, questions: "What is React?", answer: "A Library" },
  { id: 2, questions: "What is State", answer: "Memory of component" },
  { id: 3, questions: "What is hook?", answer: "Special functions" },
];

export const Day2 = () => {
  const [counter, setCounter] = useState(10);
  const [step, setStep] = useState(1);
  const [activeId, setActiveId] = useState(null);
  const [toggle, setToggle] = useState({
    notification: false,
    darkMode: false,
    autoSave: true,
  });
  const [toggleMessage, setToggleMessage] = useState("");

  // toggle a single option and update the message based on the new value
  const toggleOption = (key) => {
    setToggle((prev) => {
      const next = !prev[key];
      // compute message from the value we're about to set
      let msg = "";
      if (key === "notification") {
        msg = next ? "Notification has been set" : "Click to set Notification";
      } else if (key === "darkMode") {
        msg = next ? "Dark mode enabled" : "Dark mode disabled";
      } else if (key === "autoSave") {
        msg = next ? "Auto Save mode set" : "Auto Save mode not set";
      }
      setToggleMessage(msg);
      return { ...prev, [key]: next };
    });
  };

  const toggleFaq = (id) => {
    setActiveId(activeId === id ? null : id);
  };
  const increase = () => {
    if (counter >= 20) {
      setCounter(counter);
      alert(`The Maximum amount is ${counter}, so max amount reached`);
    } else setCounter((prev) => Math.min(prev + step, 20));
  };
  const decrease = () => {
    if (counter <= 0) {
      setCounter(counter);
      alert(`The minimum amount is ${counter}, so minimum amount reached`);
    } else setCounter((prev) => prev - 1);
  };

  const reset = () => {
    setCounter(10);
    setCounter("");
  };

  const updateStep = (e) => {
    e.preventDefault();
    setCounter(step);
  };

  return (
    <div>
      <div className='flex flex-col items-center justify-center'>
        <span>{counter}</span>
        <div className='py-12 flex gap-4'>
          <button onClick={increase}>Increase</button>
          <button onClick={decrease}>Decrease</button>
          <button onClick={reset}>Reset</button>
        </div>
        <div className='w-full h-full flex flex-col items-center justify-center'>
          <label htmlFor='step'>Step: </label>
          <input
            type='number'
            value={step}
            onChange={(e) => setStep(e.target.value)}
          />
          <button onClick={updateStep}>Update step</button>
        </div>
      </div>

      {/* The FAQs */}
      <div>
        <ul>
          {faqs.map((faq, id) => (
            <li key={id} className='w-10/12 mx-auto flex flex-col gap-4 '>
              <span>
                {faq.questions}
                <button onClick={() => toggleFaq(id)}>
                  {activeId === id ? "-" : "+"}
                </button>
              </span>
              <span>{activeId === id && <span>{faq.answer}</span>}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className='w-full flex flex-col items-center justify-between gap-4'>
        <p className='p-6 border w-72 '>{toggleMessage}</p>
        <div>
          <p>Notification: {toggle.notification ? "Enabled" : "Disabled"}</p>
          <p>Dark Mode: {toggle.darkMode ? "Enabled" : "Disabled"}</p>
          <p>Auto Save: {toggle.autoSave ? "Enabled" : "Disabled"}</p>
        </div>
        <button onClick={() => toggleOption("notification")} className='btn'>
          Set Notification
        </button>
        <button onClick={() => toggleOption("darkMode")} className='btn'>
          Change Dark Mode
        </button>
        <button onClick={() => toggleOption("autoSave")} className='btn'>
          Set Auto Save
        </button>
      </div>
    </div>
  );
};
