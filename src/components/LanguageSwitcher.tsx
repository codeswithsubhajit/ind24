import { useState } from "react";

const LanguageSwitcher = () => {
  const [lang, setLang] = useState("en"); // Default language

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLang(e.target.value);
  };

  return (
    <div>
      {/* Language Select */}
      <select id="lang-switch" value={lang} onChange={handleChange}>
        <option value="en">English</option>
        <option value="hi">हिन्दी</option>
      </select>

      {/* Content for English */}
      {/* <div lang="en" style={{ display: lang === "en" ? "inline" : "none" }}>
      </div> */}

      {/* Content for Hindi */}
      {/* <div lang="hi" style={{ display: lang === "hi" ? "inline" : "none" }}>
      </div> */}
    </div>
  );
};

export default LanguageSwitcher;
