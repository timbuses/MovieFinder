import './Button.css';

function Button({ text }) {
  return (
    <button className="button">
      <span>{text}</span>
    </button>
  );
}

export default Button;
