function ButtonComponent({ texto, acao }) {
    return (
        <button onClick={acao}>
            {texto}
        </button>
    );
}

export default ButtonComponent;