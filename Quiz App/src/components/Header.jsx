import logoImg from '../assets/quiz-logo.png';

export default function Header(){
    return <header>
        <img src={logoImg} alt="logo" />
           <h1>QUIZ APP</h1>
           <p>This is a react app that will test YOU</p>
        </header>
    };