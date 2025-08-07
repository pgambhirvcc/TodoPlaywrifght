// @ts-check
import { test, expect } from "@playwright/test";

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// Input box

test.describe("All input tests", () => {

  async function addTodoItem(page, typedValue) {
    const inputBox = page.locator(".todo-input");
    await inputBox.fill(typedValue);

    await expect(inputBox).toHaveValue(typedValue);

    const submitButton = 
    page.getByRole('button', { name: 'Submit'});

    await submitButton.click();

    const todoValue = page.getByTestId(typedValue);
    await expect(todoValue).toBeVisible();
    const deleteButton = page.getByTestId(`delete.${typedValue}`)
    await expect(deleteButton).toBeVisible();

    return {
      todoValue,
      deleteButton
    }
  }

  async function addMultipleItems(page, typedValues = []) {
    for (let typedValue of typedValues) {
      await addTodoItem(page, typedValue);
    }
  }

  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:5173");
  })


  test("Input box visibility", async ({ page }) => {

    // Input box should be visible
    const inputBox = page.locator(".todo-input");

    // Assertion
    // Expected Value, given value
    // Input box is visible, the dom displays input box
    expect(inputBox).toBeVisible();
    // It should have a padding
    await expect(inputBox).toHaveCSS("padding", "10px");
  });

  // test("Typed value visiblity", async ({ page }) => {
  //   const inputBox = page.locator(".todo-input");
  //   await inputBox.fill('ABCDEF');

  //   await expect(inputBox).toHaveValue('ABCDEF');
  // });

  test('Add todo functionality', async ({ page }) => {
    const typedValue = 'ABCDEF';
    await addTodoItem(page, typedValue);
  })

  test('Delete todo functionality', async({ page }) => {
    const typedValue = 'ABCDEF';
    const { todoValue, deleteButton } =  await addTodoItem(page, typedValue);

    // Delete functionality logic here
    await deleteButton.click();
    await expect(todoValue).toBeHidden();
  })

  test('Add multiple values', async ({ page}) => {
    const multipleValues = ['ABCD', 'DEFG', 'HIJK'];
    await addMultipleItems(page, multipleValues);

  })
});

test.describe('Theming', () => {
  test('check dark theme' , () => {
    
  })
});
