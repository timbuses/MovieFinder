import './Paragraph.css';

function Paragraph({ text, fontSize }) {
  return (
    <p className="paragraph" style={{ fontSize }}>
      {text}
    </p>
  );
}

export default Paragraph;
