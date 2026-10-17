import "./Button.css";

export default function Button({ label, classValue = "", icon }) {
  return (
    <button className={`btn-base ${classValue}`.trim()}>
      <span>{label}</span>
      {icon && <span className="icon">{icon}</span>}
    </button>
  );
}
