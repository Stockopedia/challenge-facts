import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import React from "react";
import Home, { examples } from "./page";



describe("when the Home component is rendered", () => {
  beforeEach(() => {
    render(<Home />);
  });

  it("should set the initial value of the expression", () => {
    expect(screen.getByTestId("expression-input")).toHaveValue(examples[0].dsl);
  });

  describe('and a new example expression is selected', () => {
    it.each(examples)("should set the expression when the example button $label is clicked", async ({ label, dsl }: { label: string; dsl: string }) => {
      await userEvent.click(screen.getByRole("button", { name: label }));

      expect(screen.getByTestId("expression-input")).toHaveValue(dsl);
    });
  });

  describe('and the expression is run with a valid example DSL', () => {
    it('should display a success message', async () => {
      // Only the nested example is supported in this implementation
      await userEvent.click(screen.getByRole("button", { name: examples[2].label}));
      await userEvent.click(screen.getByRole("button", { name: 'Run' }));

      expect(screen.getByRole("status")).toHaveTextContent('DSL query ran successfully');
    });

    it('should display the correct output', async () => {
      // Only the nested example is supported in this implementation
      await userEvent.click(screen.getByRole("button", { name: examples[2].label}));
      await userEvent.click(screen.getByRole("button", { name: 'Run' }));

      expect(screen.getByLabelText("Output:")).toHaveTextContent('-21');
    });
  });

  describe('and the expression is run with a valid custom DSL', () => {
    it.each([
      { label: 'Custom DSL 1', dsl: '{"expression":{"fn":"-","a":5,"b":3},"security":"ABC"}', expected: '2' },
      { label: 'Custom DSL 2', dsl: '{"expression":{"fn":"-","a":7,"b":2},"security":"DEF"}', expected: '5' },
      { label: 'Custom DSL 3', dsl: '{"expression":{"fn":"-","a":8,"b":3},"security":"GHI"}', expected: '5' },
    ])('should display the correct output for $label', async ({ dsl, expected }: { dsl: string; expected: string }) => {
      const input = screen.getByTestId("expression-input");
      await userEvent.clear(input);
      await userEvent.type(input, dsl.replace(/{/g, "{{"));

      await userEvent.click(screen.getByRole("button", { name: 'Run' }));

      expect(screen.getByLabelText("Output:")).toHaveTextContent(expected);
    });
  });

  describe('and the expression is run with an unsupported operator' , () => {
    it('should display the unsupported operator error', async () => {
      await userEvent.click(screen.getByRole("button", { name: examples[0].label}));
      await userEvent.click(screen.getByRole("button", { name: 'Run' }));

      expect(screen.getByRole("alert")).toHaveTextContent('Unsupported operator');
    });
  });

  describe('and the expression is run with an invalid JSON', () => {
    it('should display the invalid JSON error', async () => {
      await userEvent.click(screen.getByRole("button", { name: examples[3].label}));
      await userEvent.click(screen.getByRole("button", { name: 'Run' }));

      expect(screen.getByRole("alert")).toHaveTextContent('Invalid JSON');
    });
  });

  describe('and the expression is run with an invalid DSL', () => {
    it('should display the invalid DSL error', async () => {
      await userEvent.click(screen.getByRole("button", { name: examples[4].label}));
      await userEvent.click(screen.getByRole("button", { name: 'Run' }));

      expect(screen.getByRole("alert")).toHaveTextContent('Invalid DSL structure');
    });
  });

  describe('and the expression is run with an unknown security', () => {
    it('should display the missing security error', async () => {
      await userEvent.click(screen.getByRole("button", { name: examples[5].label}));
      await userEvent.click(screen.getByRole("button", { name: 'Run' }));

      expect(screen.getByRole("alert")).toHaveTextContent("Security 'ZZZ' not found");
    });
  });

  describe('and the expression is run with an unknown attribute', () => {
    it('should display the missing attribute error', async () => {
      const dsl = JSON.stringify({
        expression: { fn: "-", a: "unknown-attribute", b: 2 },
        security: "ABC",
      });

      const input = screen.getByTestId("expression-input");
      await userEvent.clear(input);
      await userEvent.type(input, dsl.replace(/{/g, "{{"));
      await userEvent.click(screen.getByRole("button", { name: "Run" }));

      expect(screen.getByRole("alert")).toHaveTextContent("Attribute 'unknown-attribute' not found");
    });
  });

  describe('and the expression is run with an unknown fact', () => {
    it('should display the missing fact error', async () => {
      const dsl = JSON.stringify({
        expression: { fn: "-", a: "shares", b: 2 },
        security: "JKL",
      });

      const input = screen.getByTestId("expression-input");
      await userEvent.clear(input);
      await userEvent.type(input, dsl.replace(/{/g, "{{"));
      await userEvent.click(screen.getByRole("button", { name: "Run" }));

      expect(screen.getByRole("alert")).toHaveTextContent("No fact found for attribute 'shares'");
    });
  });

  describe('and the interpreter produces an invalid numeric result', () => {
    it('should display the invalid numeric result error', async () => {
      const dsl = JSON.stringify({
        expression: { fn: "-", a: 1e308, b: -1e308 },
        security: "ABC",
      });

      const input = screen.getByTestId("expression-input");
      await userEvent.clear(input);
      await userEvent.type(input, dsl.replace(/{/g, "{{"));
      await userEvent.click(screen.getByRole("button", { name: "Run" }));

      expect(screen.getByRole("alert")).toHaveTextContent('Expression produced an invalid numeric result');
    });
  });
});
