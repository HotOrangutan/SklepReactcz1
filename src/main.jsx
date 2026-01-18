import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const produkty = [
	{
		id: 1,
		name: "Mleko",
		price: 43.19,
		image: "/mleko.jpg",
		count: 7,
		defaultCount: 7,
	},
	{
		id: 2,
		name: "Jajko",
		price: 10.51,
		image: "/jajko.jpg",
		count: 2,
		defaultCount: 2,
	},
	{
		id: 3,
		name: "Jablko",
		price: 31.87,
		image: "/jablko.jpg",
		count: 5,
		defaultCount: 5,
	},
	{
		id: 4,
		name: "Mąka",
		price: 1.95,
		image: "/maka.jpg",
		count: 1,
		defaultCount: 1,
	},
	{
		id: 5,
		name: "Orzechy",
		price: 18.23,
		image: "/orzechy.jpg",
		count: 8,
		defaultCount: 8,
	},
	{
		id: 6,
		name: "Chipsy",
		price: 27.6,
		image: "/chipsy.jpg",
		count: 4,
		defaultCount: 4,
	},
	{
		id: 7,
		name: "Budyń",
		price: 45.42,
		image: "/budyn.jpg",
		count: 9,
		defaultCount: 9,
	},
	{
		id: 8,
		name: "Masło",
		price: 9.38,
		image: "/maslo.jpg",
		count: 3,
		defaultCount: 3,
	},
	{
		id: 9,
		name: "Cola",
		price: 22.14,
		image: "/cola.jpg",
		count: 6,
		defaultCount: 6,
	},
	{
		id: 10,
		name: "Chleb",
		price: 3.76,
		image: "/chleb.jpg",
		count: 2,
		defaultCount: 2,
	},
	{
		id: 11,
		name: "Drewno",
		price: 49.91,
		image: "/drewno.jpg",
		count: 1,
		defaultCount: 1,
	},
	{
		id: 12,
		name: "Metal",
		price: 14.07,
		image: "/metal.jpg",
		count: 7,
		defaultCount: 7,
	},
	{
		id: 13,
		name: "Olej",
		price: 40.25,
		image: "/olej.jpg",
		count: 5,
		defaultCount: 5,
	},
	{
		id: 14,
		name: "Farba",
		price: 29.83,
		image: "/farba.jpg",
		count: 8,
		defaultCount: 8,
	},
	{
		id: 15,
		name: "Kawa",
		price: 6.12,
		image: "/kawa.jpg",
		count: 4,
		defaultCount: 4,
	},
	{
		id: 16,
		name: "Makaron",
		price: 38.5,
		image: "/makaron.jpg",
		count: 9,
		defaultCount: 9,
	},
	{
		id: 17,
		name: "Żelki",
		price: 15.34,
		image: "/zelki.jpg",
		count: 3,
		defaultCount: 3,
	},
	{
		id: 18,
		name: "Ser",
		price: 4.67,
		image: "/ser.jpg",
		count: 6,
		defaultCount: 6,
	},
	{
		id: 19,
		name: "Papryka",
		price: 36.99,
		image: "/papryka.jpg",
		count: 1,
		defaultCount: 1,
	},
	{
		id: 20,
		name: "Pomidor",
		price: 11.2,
		image: "/pomidor.jpg",
		count: 10,
		defaultCount: 10,
	},
];

const Sklep = ({ nazwa }) => {
	const [products, setProducts] = useState(produkty);
	const [balance, setBalance] = useState(100);
	const buy = (id) => {
		const productToBuy = products.find((p) => p.id === id);

		const updatedProducts = products.map((p) =>
			p.id === id
				? {
						...p,
						count: p.count - 1,
					}
				: p,
		);
		if (balance < productToBuy.price) return;

		setBalance((prev) => prev - productToBuy.price);
		setProducts(updatedProducts);
	};

	const restock = (id) => {
		const updatedProducts = products.map((p) =>
			p.id === id
				? {
						...p,
						count: p.defaultCount,
					}
				: p,
		);
		setProducts(updatedProducts);
	};

	return (
		<>
			<h1>Sklep {nazwa}</h1>
			<h1>Stan konta {balance.toFixed(2)}</h1>
			<div className="kontener">
				{products.map(({ id, name, price, image, count }) => (
					<div key={id} className="karta">
						<b>{name}</b>
						{price}zl
						<img src={image} alt={name} width={150} height={100} />
						{count > 0 ? (
							<button
								type="button"
								className="przycisk"
								onClick={() => buy(id)}
							>
								Kup {count}
							</button>
						) : (
							<p>Brak produktu</p>
						)}
						<button
							type="button"
							className="przycisk"
							disabled={count > 0}
							onClick={() => restock(id)}
						>
							Dostawa
						</button>
					</div>
				))}
			</div>
		</>
	);
};

function App() {
	return <Sklep nazwa="Osiedlufka" />;
}

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
