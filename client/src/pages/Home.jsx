import React from "react";
import { Tabs } from "antd";

import Chart from "../components/Chart";
import GameCard from "../components/GameCard";
import TableHead from "../components/TableHead";
import TableBody from "../components/TableBody";
import Table from "../components/Table";
import NoDataFound from "../components/NoDataFound";
import games from "../seeders/db/games.json";

const gameNames = games.games.map((game) => game.name);
const gamePrices = games.games.map((game) => Number(game.price));

const cardStyle = {
	backgroundColor: "#c7d5e0",
	borderWidth: 2,
	borderColor: "#2a475e",
};

const tabs = [
	{
		key: "default",
		label: "Default",
		children: (
			<table className="table-auto m-2 mx-auto" style={{ minWidth: "95%" }}>
				<TableHead />
				{games.games.map((game, index) => (
					<TableBody game={game} key={index} />
				))}
			</table>
		),
	},
	{
		key: "sorter",
		label: "With Sorter",
		children: <Table game={games.games} />,
	},
];

function Home() {
	if (games.games.length === 0) {
		return <NoDataFound />;
	}

	return (
		<>
			<h1 className="text-center text-3xl font-bold mt-10">Differential Price</h1>
			<div className="container mx-auto text-center mt-10 mb-10">
				<Chart game={gameNames} price={gamePrices} />
			</div>

			<h1 className="text-center text-3xl font-bold mt-10">List Game With Price</h1>
			<div className="container mx-auto text-center mt-10 mb-10">
				<div className="card ml-14 mr-14 shadow-xl" style={cardStyle}>
					<div className="m-8 overflow-auto">
						<Tabs items={tabs} />
					</div>
				</div>
			</div>

			<h1 className="text-center text-3xl font-bold mt-10">Game Database</h1>
			<div className="container mx-auto text-center mt-10 mb-10">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-10 mr-10">
					{games.games.map((game, index) => (
						<GameCard game={game} key={index} isHome={true} />
					))}
				</div>
			</div>
		</>
	);
}

export default Home;
