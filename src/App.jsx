import { useState, useEffect } from "react";
import "./App.css";
import FormComponent from "./components/FormComponent";
import ListComponent from "./components/ListComponent";
import ButtonComponent from "./components/ButtonComponent";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
    const [texto, setTexto] = useState("");

    const [tarefas, setTarefas] = useState(
        () => {
            const tarefasSalvas = localStorage.getItem(
                "tarefas"
            );

            return tarefasSalvas
                ? JSON.parse(tarefasSalvas)
                : [];
        }
    );

    useEffect(() => {
        localStorage.setItem(
            "tarefas",
            JSON.stringify(tarefas)
        );
    }, [tarefas]);

    function adicionarTarefa() {
        if (texto.trim() !== "") {
            const tarefaJaExiste = tarefas.find(
                tarefa => tarefa.texto === texto
            );

            if (tarefaJaExiste) {
                alert("Essa tarefa já foi adicionada!");
                return;
            }

            const tarefa = {
                texto: texto,
                concluida: false
            };

            setTarefas([...tarefas, tarefa]);
            setTexto("");
        }
    }

    function limparTarefas() {
        setTarefas([]);
    }

    function removerTarefa(indiceRemover) {
        const listaAtualizada = tarefas.filter(
            (tarefa, indice) =>
                indice !== indiceRemover
        );

        setTarefas(listaAtualizada);
    }

    function concluirTarefa(indiceSelecionado) {
        const listaAtualizada = tarefas.map(
            (tarefa, indice) => {
                if (indice === indiceSelecionado) {
                    return {
                        ...tarefa,
                        concluida: !tarefa.concluida
                    };
                }

                return tarefa;
            }
        );

        setTarefas(listaAtualizada);
    }

    return (
        <div className="container">

            <Header />

            <p className="digitado">
                Você digitou: {texto}
            </p>

            {tarefas.length === 0 &&
                <p className="vazio">
                    Nenhuma tarefa cadastrada
                </p>
            }

            <FormComponent
                texto={texto}
                adicionarTarefa={adicionarTarefa}
                setTexto={setTexto}
            />

            <ListComponent
                tarefas={tarefas}
                removerTarefa={removerTarefa}
                concluirTarefa={concluirTarefa}
            />

            <p className="digitado">
                Total de tarefas {tarefas.length}
            </p>

            <ButtonComponent
                texto="Limpar Tarefas"
                acao={limparTarefas}
            />

            <Footer />

        </div>
    );
}

export default App;