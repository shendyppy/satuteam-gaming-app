import { render, screen } from "@testing-library/react";
import App from "./App";
import games from "./seeders/db/games.json";

describe("App", () => {
	test("renders navbar", () => {
		render(<App />);

		screen.getByText("SATUTEAM");
		screen.getByText("Cart");
		screen.getByText("Add a Game");
	});

	test("renders footer", () => {
		render(<App />);

		screen.getByText(/Copyright © 2023 - All right reserved/);
	});

	test("renders the game database on home", () => {
		render(<App />);

		screen.getByText("Game Database");
		expect(screen.getAllByText(games.games[0].name).length).toBeGreaterThan(0);
	});
});
