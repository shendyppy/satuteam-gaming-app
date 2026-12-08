import "@testing-library/jest-dom";

// jsdom has no matchMedia; antd's responsive hooks need it.
window.matchMedia ??= (query) => ({
	matches: false,
	media: query,
	addListener() {},
	removeListener() {},
	addEventListener() {},
	removeEventListener() {},
});
