import Button from './components/Button/Button';
import Paragraph from './components/Paragraph/Paragraph';
import Title from './components/Title/Title';

function App() {
  return (
    <>
      <Button text={'Искать'} />
      <br />
      <Paragraph text={'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.'} fontSize={16} />
      <br />
      <Title text={'Поиск'}/>
    </>
  );
}

export default App;
