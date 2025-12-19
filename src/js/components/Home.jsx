

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import React, { useState } from "react";
//create your first component
const Home = () => {
	const [inputValue, setInputValue] = useState("")
	const [lista, setLista] = useState([])
	const handleBundle = () => {
		if (inputValue.trim() === "") {
			return alert(" Ey! Te olvidaste d escribir! ");

		}


		setLista([...lista, "-Tarea : " + inputValue])
		setInputValue("");


	}

	return (
		<div className="Container-list">


			<h1 className="Titulo text-center ">Cosas por hacer </h1>
			<div className="text-center">
				<input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
				<ul>
					{lista.map((tarea, index) => (
						<li
							key={index} className="list-item">
							<span>
								{index+1}
								{tarea}
							</span>
							<button onClick={()=>{
								const nuevaLista = lista.filter((_,i) => i !==index);
								setLista(nuevaLista);
							}}
							
							
							>
								❌


							</button>



						</li>
					)
					)}
				</ul>
				<button className="button-añadir" type="button" onClick={handleBundle}>Añadir</button>
			</div>








		</div>
	);
};

export default Home;