import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "../app/components/Counter";

describe("Counter", () => {
  test("render inicial en 0", () => {
    render(<Counter />);
    expect(screen.getByTestId("count")).toHaveTextContent("Valor: 0");
  });

  test("incrementa con el botón +", async () => {
    const user = userEvent.setup();
    render(<Counter />);
    await user.click(screen.getByText("+"));
    expect(screen.getByTestId("count")).toHaveTextContent("Valor: 1");
  });

  test("decrementa con el botón -", async () => {
    const user = userEvent.setup();
    render(<Counter />);
    await user.click(screen.getByText("-"));
    expect(screen.getByTestId("count")).toHaveTextContent("Valor: -1");
  });

  test("incrementa con tecla ArrowUp", async () => {
    const user = userEvent.setup();
    render(<Counter />);
    const container = screen.getByTestId("count").parentElement!;
    container.focus();
    await user.keyboard("{ArrowUp}");
    expect(screen.getByTestId("count")).toHaveTextContent("Valor: 1");
  });

  test("decrementa con tecla ArrowDown", async () => {
    const user = userEvent.setup();
    render(<Counter />);
    const container = screen.getByTestId("count").parentElement!;
    container.focus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByTestId("count")).toHaveTextContent("Valor: -1");
  });
});
