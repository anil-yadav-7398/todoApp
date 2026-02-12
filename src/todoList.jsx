import { useState } from "react";
import { Card, CardContent, Button, Input } from "@mui/material";
import { Check, Trash2, } from "lucide-react";
function ToDo() {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");

    //Load from localStorage useEffect(() => { const saved = localStorage.getItem("todos"); if (saved) setTodos(JSON.parse(saved)); }, []);

    //Save to localStorage useEffect(() => { localStorage.setItem("todos", JSON.stringify(todos)); }, [todos]);

    const addTodo = () => {
        if (!text.trim())
            return; setTodos([...todos, { id: Date.now(), text, done: false }]); setText("");
    };

    const toggleTodo = (id) => {
        setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((t) => t.id !== id));
    };

    return (<>
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <Card className="w-full max-w-md shadow-lg rounded-2xl"> <CardContent className="p-6">
                <h1 className="text-2xl font-bold mb-4 text-center" style={{ color: "green", fontFamily: "sans-serif" }}>Todo List</h1>

                <div className="flex gap-2 mb-4">
                    <Input
                        placeholder="Add a new task"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addTodo()}
                    />
                    <Button onClick={addTodo}>Add</Button>
                </div>

                <ul className="space-y-2">
                    {todos.map((todo) => (
                        <li
                            key={todo.id}
                            className="flex items-center justify-between bg-white p-2 rounded-xl shadow"
                        >
                            <span
                                className={`flex-1 ${todo.done ? "line-through text-gray-400" : ""
                                    }`}
                            >
                                {todo.text}
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    size="icon"
                                    variant="outline"
                                    onClick={() => toggleTodo(todo.id)}
                                >
                                    <Check style={{ color: "green" }} />
                                </Button>
                                <Button
                                    size="icon"
                                    variant="destructive"
                                    onClick={() => deleteTodo(todo.id)}
                                >
                                    <Trash2 style={{ color: "red" }} />
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>

            </CardContent>

            </Card>


        </div>

        <div style={{
            background: "black",
            fontFamily: "-apple-system",
            fontSize: 30,
            textAlign: "center",
            border: "1px solid gray",
            borderRadius: 20,
            marginTop: 50,
        }}>
            <h2
                style={{
                    color: "orange"
                }
                }
            > Full Stack Java developer</h2>
        </div>
    </>
    );
}

export default ToDo;